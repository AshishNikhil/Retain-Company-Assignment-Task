const userModel = require('../models/userModel');
const { hashPassword, checkPassword } = require('../utils/hash');

exports.getAllUsers = async (req, res) => {
  const users = await userModel.getAll();
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await userModel.getById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};

exports.createUser = async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await hashPassword(password);
  const user = await userModel.create(name, email, hashed);
  res.status(201).json(user);
};

exports.updateUser = async (req, res) => {
  const { name, email } = req.body;
  const user = await userModel.update(req.params.id, name, email);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};

exports.deleteUser = async (req, res) => {
  const result = await userModel.remove(req.params.id);
  if (!result) return res.status(404).json({ error: 'User not found' });
  res.json({ message: 'User deleted' });
};

exports.searchUsers = async (req, res) => {
  const users = await userModel.search(req.query.name || '');
  res.json(users);
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findByEmail(email);
  if (!user || !(await checkPassword(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ message: 'Login successful' });
};
