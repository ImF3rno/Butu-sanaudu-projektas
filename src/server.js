import env from './config/env.js';
import app from './app.js';
import { ping, pool } from './config/db.js';

(async () => {
  try {
    await ping();
    const [[info]] = await pool.query('SELECT DATABASE() AS db, VERSION() AS version');
    if (!info.db) throw new Error('No database selected');
    console.log('Connected to MySQL, DB =', info.db, 'Version =', info.version);
  } catch (e) {
    console.error('DB init failed:', e);
    process.exit(1);
  }

  app.listen(env.port, () => {
    console.log(`Server listening on http://localhost:${env.port}`);
  });
})();
