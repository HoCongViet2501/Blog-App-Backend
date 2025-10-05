import cors from 'cors';
import helmet from 'helmet';
import { Router } from 'express';

export function applySecurity(router: Router) {
	router.use(helmet());
	router.use(cors());
}
