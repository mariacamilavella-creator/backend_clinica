import supabase from './config/supabase.js';

const { data, error } = await supabase
  .from('nombre_de_tu_tabla')
  .select('*');

if (error) console.error(error);
else console.log(data);
