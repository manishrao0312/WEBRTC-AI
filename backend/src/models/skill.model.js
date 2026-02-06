const db = require("../config/db");

const addSkill = async (userId, skillName, level, type) => {
  const res = await db.query(
    `INSERT INTO skills (user_id, skill_name, level, type)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, skillName, level, type]
  );
  return res.rows[0];
};

const getUserSkills = async (userId) => {
  const res = await db.query(
    "SELECT * FROM skills WHERE user_id=$1",
    [userId]
  );
  return res.rows;
};

module.exports = { addSkill, getUserSkills };
