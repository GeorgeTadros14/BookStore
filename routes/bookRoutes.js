const router = require('express').Router();
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const { auth, adminOnly } = require('../middleware/authMiddleware');

router.get('/',       getBooks);
router.get('/:id',    getBookById);
router.post('/',      auth, createBook);        // must be logged in
router.put('/:id',    auth, updateBook);        // must be logged in
router.delete('/:id', auth, adminOnly, deleteBook); // admins only
module.exports = router;