import { Router } from 'express'
import {
  getNotas,
  getNota,
  createNota,
  updateNota,
  deleteNota
} from '../controllers/notas_clinicas.controller.js'

const router = Router()

router.get('/', getNotas)
router.get('/:id', getNota)
router.post('/', createNota)
router.put('/:id', updateNota)
router.delete('/:id', deleteNota)

export default router
