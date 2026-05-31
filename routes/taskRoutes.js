const express = require('express');
const taskController = require('../controllers/taskController');
const protect = require('../middleware/protect');

const router = express.Router();

router.route('/')
  .get(taskController.getAllTasks)
  .post(protect, taskController.createTask);

router.route('/:id')
  .get(taskController.getTask)
  .put(protect, taskController.updateTask)
  .delete(protect, taskController.deleteTask);

module.exports = router;