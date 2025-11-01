import express from 'express';
import { getTransactionsByUserId } from '../controllers/transactionsController.js';
import { deleteTransactionById } from '../controllers/transactionsController.js';
import { createTransaction } from '../controllers/transactionsController.js';
import { getSummaryByUserId } from '../controllers/transactionsController.js';

const router = express.Router();



router.post('/', createTransaction);

router.get('/:userId', getTransactionsByUserId);



router.delete('/:id', deleteTransactionById);

router.get('/summary/:userId', getSummaryByUserId);


export default router;