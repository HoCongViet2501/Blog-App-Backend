import createError from 'http-errors';
import { logger } from '../utils/logger.js';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err, _req, res, _next) {
    const httpError = createHttpError(err);
    if (httpError.status >= 500) {
        logger.error({ err: httpError }, 'Unhandled error');
    }
    res.status(httpError.status).json({
        status: httpError.status,
        message: httpError.message,
        errors: httpError.errors,
    });
}
function createHttpError(err) {
    if (createError.isHttpError(err))
        return err;
    if (err instanceof Error)
        return createError(500, err.message);
    return createError(500, 'Internal Server Error');
}
