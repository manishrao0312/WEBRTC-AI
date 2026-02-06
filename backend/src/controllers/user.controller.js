const pool = require('../config/db');

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [id]
    );

    connection.release();

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to retrieve user' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT id, name, email, created_at FROM users'
    );

    connection.release();

    res.json(users);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const connection = await pool.getConnection();
    await connection.execute(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, id]
    );

    connection.release();

    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
};

const addSkills = async (req, res) => {
  try {
    const { id } = req.params;
    const { skills } = req.body;

    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({ error: 'Skills must be an array' });
    }

    const connection = await pool.getConnection();

    for (const skill of skills) {
      await connection.execute(
        'INSERT INTO user_skills (user_id, skill_name) VALUES (?, ?)',
        [id, skill]
      );
    }

    connection.release();

    res.json({ message: 'Skills added successfully' });
  } catch (error) {
    console.error('Add skills error:', error);
    res.status(500).json({ error: 'Failed to add skills' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const connection = await pool.getConnection();
    
    // Delete user skills
    await connection.execute('DELETE FROM user_skills WHERE user_id = ?', [id]);
    
    // Delete user
    await connection.execute('DELETE FROM users WHERE id = ?', [id]);

    connection.release();

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

module.exports = {
  getUserById,
  getAllUsers,
  updateUser,
  addSkills,
  deleteUser
};
