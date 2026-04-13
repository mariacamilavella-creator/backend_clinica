import supabase from '../db/db.js'

export const getDiagnosticos = async (req, res) => {
  const { data, error } = await supabase.from('diagnostico').select('*')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
}

export const getDiagnostico = async (req, res) => {
  const { data, error } = await supabase
    .from('diagnostico')
    .select('*')
    .eq('id_diagnostico', req.params.id)
    .single()
  if (error) return res.status(404).json({ error: 'Diagnóstico no encontrado' })
  res.json(data)
}

export const createDiagnostico = async (req, res) => {
  const { id_paciente, id_medico, fecha, codigo_cie10, descripcion, estado } = req.body
  const { data, error } = await supabase
    .from('diagnostico')
    .insert([{ id_paciente, id_medico, fecha, codigo_cie10, descripcion, estado }])
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
}

export const updateDiagnostico = async (req, res) => {
  const { descripcion, estado, codigo_cie10, fecha } = req.body
  const { data, error } = await supabase
    .from('diagnostico')
    .update({ descripcion, estado, codigo_cie10, fecha })
    .eq('id_diagnostico', req.params.id)
    .select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
}

export const deleteDiagnostico = async (req, res) => {
  const { error } = await supabase
    .from('diagnostico')
    .delete()
    .eq('id_diagnostico', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ message: 'Diagnóstico eliminado' })
}