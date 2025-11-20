import { makeController } from './_crud.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const c = makeController('payment_allocations', { idKey: 'allocation_id' });

export const list = asyncHandler(c.list);
export const get = asyncHandler(c.get);
export const create = asyncHandler(c.create);
export const update = asyncHandler(c.update);
export const remove = asyncHandler(c.remove);

