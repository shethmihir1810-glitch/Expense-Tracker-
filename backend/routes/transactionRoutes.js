import { Router } from 'express';
import * as c from '../controllers/transactionController.js';

const router = Router();
router.get('/summary', c.summary);
router.route('/').get(c.list).post(c.create);
router.route('/:id').put(c.update).delete(c.remove);
export default router;
