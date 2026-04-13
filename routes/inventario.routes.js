import { Router } from 'express'
import {
  getInventario, getItem, createItem, updateItem, deleteItem
} from '../controllers/inventario.controller.js'

const router = Router()
router.get('/', getInventario)
router.get('/:id', getItem)
router.post('/', createItem)
router.put('/:id', updateItem)
router.delete('/:id', deleteItem)

export default router
