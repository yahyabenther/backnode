// routes/user-routes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user-controller');

// Routes d'authentification
router.post('/login', userController.login);
router.post('/register', userController.register);

// Routes CRUD
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;