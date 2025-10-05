import express from 'express';
import morgan from 'morgan';
import { applySecurity } from '../middlewares/security.middleware.js';
import { errorHandler } from '../middlewares/error.middleware.js';
import { notFoundHandler } from '../middlewares/notFound.middleware.js';
import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import fs from 'fs';
import { RegisterRoutes } from '../routes/routes.js';
export function createExpressApp() {
    const app = express();
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(morgan('dev'));
    const api = Router();
    applySecurity(api);
    app.use('/api', api);
    // Register TSOA-generated routes
    RegisterRoutes(app);
    // Serve TSOA-generated OpenAPI spec and Swagger UI
    app.get('/api/v1/swagger.json', (_req, res) => {
        // Prefer dist swagger when compiled, fallback to src during dev
        const distSpec = path.resolve(process.cwd(), 'dist/swagger/swagger.json');
        const srcSpec = path.resolve(process.cwd(), 'src/swagger/swagger.json');
        const specPath = fs.existsSync(distSpec) ? distSpec : srcSpec;
        res.sendFile(specPath);
    });
    app.use('/api/v1/swagger', swaggerUi.serve, (_req, res) => {
        const distSpec = path.resolve(process.cwd(), 'dist/swagger/swagger.json');
        const srcSpec = path.resolve(process.cwd(), 'src/swagger/swagger.json');
        const specPath = fs.existsSync(distSpec) ? distSpec : srcSpec;
        const spec = JSON.parse(fs.readFileSync(specPath, 'utf-8'));
        return swaggerUi.setup(spec)(_req, res);
    });
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}
