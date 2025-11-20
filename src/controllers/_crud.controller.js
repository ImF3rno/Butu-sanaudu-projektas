
import { sqlList, sqlGet, sqlCreate, sqlUpdate, sqlDelete } from '../repositories/_crud.repo.js';

export function makeController(table, opts={}) {
  const idKey = opts.idKey || 'id';
  const list = async (_req, res) => {
    const rows = await sqlList(table, idKey)();
    res.json(rows);
  };
  const get = async (req, res) => {
    const id = Number(req.params.id);
    const row = await sqlGet(table, idKey)(id);
    if (!row) return res.status(404).json({ error: `${table} not found` });
    res.json(row);
  };
  const create = async (req, res) => {
    const created = await sqlCreate(table, idKey, opts)(req.body || {});
    res.status(201).json(created);
  };
  const update = async (req, res) => {
    const id = Number(req.params.id);
    const updated = await sqlUpdate(table, idKey, opts)(id, req.body || {});
    if (!updated) return res.status(404).json({ error: `${table} not found` });
    res.json(updated);
  };
  const remove = async (req, res) => {
    const id = Number(req.params.id);
    await sqlDelete(table, idKey)(id);
    res.status(204).end();
  };
  return { list, get, create, update, remove };
}
