import cors from 'cors';
import helmet from 'helmet';
export function applySecurity(router) {
    router.use(helmet());
    router.use(cors());
}
