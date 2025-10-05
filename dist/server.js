import 'reflect-metadata';
import { createServer } from 'http';
import { createExpressApp } from './loaders/index.js';
import { env, logger } from './config/index.js';
import { AppDataSource } from './config/database.js';
async function startServer() {
    try {
        // Initialize database connection
        await AppDataSource.initialize();
        logger.info('Database connection established');
        const app = createExpressApp();
        const server = createServer(app);
        server.listen(env.PORT, () => {
            logger.info(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
        });
    }
    catch (error) {
        logger.error({ error }, 'Failed to start server');
        process.exit(1);
    }
}
startServer();
