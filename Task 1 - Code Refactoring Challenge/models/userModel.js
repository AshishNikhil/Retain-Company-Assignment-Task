const mysql = require('mysql2/promise');
const dbConfig = require('../db');

const runQuery = async (query, params) => {
  const conn = await mysql.createConnection(dbConfig);
  const [rows] = await conn.execute(query, params);
  await conn.end();
  return rows;
};

exports.getAll = () => runQuery('SELECT id, name, email FROM users', []);

exports.getById = (id) => runQuery('SELECT id, name, email FROM users WHERE id = ?', [id])
  .then(rows => rows[0]);

exports.create = (name, email, password) =>
  runQuery('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password])
    .then(() => ({ name, email }));

exports.update = (id, name, email) =>
  runQuery('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id])
    .then(() => ({ id, name, email }));

exports.remove = (id) =>
  runQuery('DELETE FROM users WHERE id = ?', [id])
    .then(rows => rows.affectedRows > 0);

exports.search = (name) =>
  runQuery('SELECT id, name, email FROM users WHERE name LIKE ?', [`%${name}%`]);

exports.findByEmail = (email) =>
  runQuery('SELECT * FROM users WHERE email = ?', [email])
    .then(rows => rows[0]);
