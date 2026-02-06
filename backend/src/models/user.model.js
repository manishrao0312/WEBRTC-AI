const db = require("../config/db");

const createUser = async (name, email, passwordHash) => {
  const res = await db.query(
    "INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING *",
    [name, email, passwordHash]
  );
  return res.rows[0];
};

const findByEmail = async (email) => {
  const res = await db.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  return res.rows[0];
};

module.exports = { createUser, findByEmail };
