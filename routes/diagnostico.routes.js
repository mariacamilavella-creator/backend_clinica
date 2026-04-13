import { Router } from 'express'
import {
  getDiagnosticos, getDiagnostico, createDiagnostico, updateDiagnostico, deleteDiagnostico
} from '../controllers/diagnostico.controller.js'

const router = Router()
router.get('/', getDiagnosticos)
router.get('/:id', getDiagnostico)
router.post('/', createDiagnostico)
router.put('/:id', updateDiagnostico)
router.delete('/:id', deleteDiagnostico)

export default router
