import express from 'express'
import {
  getDiagnosticos,
  getDiagnostico,
  createDiagnostico,
  updateDiagnostico,
  deleteDiagnostico
} from '../controllers/diagnosticos.controller.js'

const router = express.Router()

router.get('/', getDiagnosticos)
router.get('/:id', getDiagnostico)
router.post('/', createDiagnostico)
router.put('/:id', updateDiagnostico)
router.delete('/:id', deleteDiagnostico)

export default router