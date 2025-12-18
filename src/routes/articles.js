import express from 'express'
import { createArticle, getAllArticles, getArticleById, updateArticle, deleteArticle } from '../controllers/articleController.js'

const router = express.Router()

router.post('/', createArticle)
router.get('/', getAllArticles)
router.get('/:id', getArticleById)
router.delete('/:id', deleteArticle)
router.put('/:id', updateArticle)
router.patch('/:id', (req, res) => {})

export default router