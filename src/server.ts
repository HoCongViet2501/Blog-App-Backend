import 'reflect-metadata';
import { createServer, Server } from 'http';
import { createExpressApp } from './loaders/index.js';
import { env, logger } from './config/index.js';
import { AppDataSource } from './config/database.js';

let httpServer: Server | undefined;

async function startServer() {
  try {
    // Initialize database connection
    await AppDataSource.initialize();
    logger.info('Database connection established');

    const app = createExpressApp();
    httpServer = createServer(app);

    httpServer.listen(env.PORT, () => {
      logger.info(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
    });

    // Graceful shutdown handlers
    const shutdown = async (signal: NodeJS.Signals | 'uncaughtException' | 'unhandledRejection' | 'SIGUSR2', error?: unknown) => {
      try {
        if (error) {
          logger.error({ error }, `Shutting down due to ${signal}`);
        } else {
          logger.info(`Shutting down due to ${signal}`);
        }

        // Close HTTP server
        await new Promise<void>((resolve) => {
          if (httpServer) {
            httpServer.close(() => resolve());
          } else {
            resolve();
          }
        });

        // Close DB connection
        if (AppDataSource.isInitialized) {
          await AppDataSource.destroy();
        }
      } catch (e) {
        logger.error({ error: e }, 'Error during shutdown');
      } finally {
        // Special handling for nodemon restarts
        if (signal === 'SIGUSR2') {
          // Let nodemon restart the process cleanly
          process.kill(process.pid, 'SIGUSR2');
          return;
        }
        process.exit(error ? 1 : 0);
      }
    };

    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
    process.once('SIGUSR2', () => void shutdown('SIGUSR2'));
    process.on('uncaughtException', (err) => void shutdown('uncaughtException', err));
    process.on('unhandledRejection', (reason) => void shutdown('unhandledRejection', reason));
  } catch (error) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
}

startServer();
