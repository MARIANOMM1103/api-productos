import { Router } from 'express'
import * as c from '../controllers/categorias.controller.js'

const router = Router()

router.get('/categorias', c.getAll)
router.get('/categorias/:id', c.getOne)
router.post('/categorias', c.create)
router.put('/categorias/:id', c.update)
router.delete('/categorias/:id', c.remove)

export default router
