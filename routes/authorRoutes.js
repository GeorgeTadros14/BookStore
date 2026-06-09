const router = require('express').Router();
const {
  getAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authorController');
const { auth, adminOnly } = require('../middleware/authMiddleware');

router.get('/',       getAuthors);
router.get('/:id',    getAuthorById);
router.post('/',      auth, createAuthor);
router.put('/:id',    auth, updateAuthor);
router.delete('/:id', auth, adminOnly, deleteAuthor);

module.exports = router;