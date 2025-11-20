import { Router } from 'express';
import * as c from '../controllers/v_invoice_balance.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const r = Router();

r.get('/', asyncHandler(c.list));
r.get('/:id', asyncHandler(c.get));

export default r;
