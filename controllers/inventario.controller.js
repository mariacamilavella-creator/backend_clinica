import supabase from '../db/db.js'

export const getInventarios = async (req, res) => {
  const { data, error } = await supabase.from('inventario').select('*')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
}

export const getInventario = async (req, res) => {
  const { data, error } = await supabase
    .from('inventario')
    .select('*')
    .eq('id_inventario', req.params.id)
    .single()

  if (error) return res.status(404).json({ error: 'No encontrado' })
  res.json(data)
}

export const createInventario = async (req, res) => {
  const { data, error } = await supabase
    .from('inventario')
    .insert([req.body])
    .select()

  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
}

export const updateInventario = async (req, res) => {
  const { data, error } = await supabase
    .from('inventario')
    .update(req.body)
    .eq('id_inventario', req.params.id)
    .select()

  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
}

export const deleteInventario = async (req, res) => {
  const { error } = await supabase
    .from('inventario')
    .delete()
    .eq('id_inventario', req.params.id)

  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Eliminado' })
}