const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const rbacMiddleware = require('../middleware/rbac');
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask } = require('../controllers/taskController');

// auth → rbac applied to all task routes
router.use(authMiddleware, rbacMiddleware);

router.get('/',     getAllTasks);
router.post('/',    createTask);
router.get('/:id',  getTaskById);
router.put('/:id',  updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
