import { Router } from 'express';
import users from './users.routes.js';
import roles from './roles.routes.js';
import apartments from './apartments.routes.js';
import providers from './providers.routes.js';
import expenseCategories from './expense_categories.routes.js';
import leases from './leases.routes.js';
import expenses from './expenses.routes.js';
import invoices from './invoices.routes.js';
import invoiceItems from './invoice_items.routes.js';
import payments from './payments.routes.js';
import paymentAllocations from './payment_allocations.routes.js';
import invoiceBalance from './v_invoice_balance.routes.js';

const router = Router();

router.use('/users', users);
router.use('/roles', roles);
router.use('/apartments', apartments);
router.use('/providers', providers);
router.use('/expense-categories', expenseCategories);
router.use('/leases', leases);
router.use('/expenses', expenses);
router.use('/invoices', invoices);
router.use('/invoice-items', invoiceItems);
router.use('/payments', payments);
router.use('/payment-allocations', paymentAllocations);
router.use('/invoice-balance', invoiceBalance);

router.get('/db/info', async (req, res, next) => {
    try {
      const [[row]] = await (await import('../config/db.js')).pool.query('SELECT DATABASE() AS db, VERSION() AS version');
      res.json(row);
    } catch (e) { next(e); }
  });
  

export default router;
