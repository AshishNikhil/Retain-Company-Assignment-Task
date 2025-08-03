const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/users', userController.getAllUsers);
router.get('/user/:id', userController.getUserById);
router.post('/users', userController.createUser);
router.put('/user/:id', userController.updateUser);
router.delete('/user/:id', userController.deleteUser);
router.get('/search', userController.searchUsers);
router.post('/login', userController.login);

module.exports = router;
