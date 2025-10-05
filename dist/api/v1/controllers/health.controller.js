import { getHealthStatus } from '../../../services/health.service.js';
export function healthController(_req, res) {
    const data = getHealthStatus();
    res.json(data);
}
