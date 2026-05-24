const express = require('express');
const router = express.Router();
const {
  postItem,
  getAllItems,
  getItemById,
  markAsReturned,
  deleteItem
} = require('../controllers/itemController');
const upload = require('../middleware/uploadMiddleware');

// No auth middleware — open access for all students
router.get('/', getAllItems);
router.get('/:id', getItemById);
router.post('/', upload.single('image'), postItem);
router.put('/:id/returned', markAsReturned);
router.delete('/:id', deleteItem);

module.exports = router;
