import supabase from '../db/db.js'

export const getInventario = async (req, res) => {
  const { data, error } = await supabase.from('inventario').select('*')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
}

export const getItem = async (req, res) => {
  const { data, error } = await supabase
    .from('inventario')
    .select('*')
    .eq('id_item', req.params.id)
    .single()
  if (error) return res.status(404).json({ error: 'Item no encontrado' })
  res.json(data)
}

export const createItem = async (req, res) => {
  const { nombre, categoria, cantidad, unidad, stock_minimo } = req.body
  const { data, error } = await supabase
    .from('inventario')
    .insert([{ nombre, categoria, cantidad, unidad, stock_minimo }])
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
}

export const updateItem = async (req, res) => {
  const { nombre, categoria, cantidad, unidad, stock_minimo } = req.body
  const { data, error } = await supabase
    .from('inventario')
    .update({ nombre, categoria, cantidad, unidad, stock_minimo })
    .eq('id_item', req.params.id)
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
}

export const deleteItem = async (req, res) => {
  const { error } = await supabase
    .from('inventario')
    .delete()
    .eq('id_item', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Item eliminado del inventario' })
}