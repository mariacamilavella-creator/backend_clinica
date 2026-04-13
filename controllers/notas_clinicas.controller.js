import supabase from '../db/db.js'

export const getNotas = async (req, res) => {
  const { data, error } = await supabase.from('notas_clinicas').select('*')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
}

export const getNota = async (req, res) => {
  const { data, error } = await supabase
    .from('notas_clinicas')
    .select('*')
    .eq('id_nota', req.params.id)
    .single()
  if (error) return res.status(404).json({ error: 'Nota clínica no encontrada' })
  res.json(data)
}

export const createNota = async (req, res) => {
  const { id_paciente, id_medico, fecha, descripcion, tipo } = req.body
  const { data, error } = await supabase
    .from('notas_clinicas')
    .insert([{ id_paciente, id_medico, fecha, descripcion, tipo }])
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
}

export const updateNota = async (req, res) => {
  const { descripcion, tipo, fecha } = req.body
  const { data, error } = await supabase
    .from('notas_clinicas')
    .update({ descripcion, tipo, fecha })
    .eq('id_nota', req.params.id)
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
}

export const deleteNota = async (req, res) => {
  const { error } = await supabase
    .from('notas_clinicas')
    .delete()
    .eq('id_nota', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Nota clínica eliminada' })
}