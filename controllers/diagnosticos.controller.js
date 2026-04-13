import supabase from '../db/db.js'

// Obtener todos
export const getDiagnosticos = async (req, res) => {
  const { data, error } = await supabase
    .from('diagnosticos')
    .select('*')

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
}

// Obtener uno
export const getDiagnostico = async (req, res) => {
  const { data, error } = await supabase
    .from('diagnosticos')
    .select('*')
    .eq('id_diagnostico', req.params.id)
    .single()

  if (error) return res.status(404).json({ error: 'No encontrado' })
  res.json(data)
}

// Crear
export const createDiagnostico = async (req, res) => {
  const { data, error } = await supabase
    .from('diagnosticos')
    .insert([req.body])
    .select()

  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
}

// Actualizar
export const updateDiagnostico = async (req, res) => {
  const { data, error } = await supabase
    .from('diagnosticos')
    .update(req.body)
    .eq('id_diagnostico', req.params.id)
    .select()

  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
}

// Eliminar
export const deleteDiagnostico = async (req, res) => {
  const { error } = await supabase
    .from('diagnosticos')
    .delete()
    .eq('id_diagnostico', req.params.id)

  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Eliminado' })
}