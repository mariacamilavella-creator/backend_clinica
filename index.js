import express from 'express'
import dotenv from 'dotenv'

import notasRoutes from './routes/notas_clinicas.routes.js'
import inventarioRoutes from './routes/inventario.routes.js'
import diagnosticosRoutes from './routes/diagnosticos.routes.js'

dotenv.config()
const app = express()

app.use(express.json())

// Ruta de prueba
app.get('/ping', (req, res) => res.json({ message: 'pong' }))

// Rutas
app.use('/notas_clinicas', notasRoutes)
app.use('/inventario', inventarioRoutes)
app.use('/diagnosticos', diagnosticosRoutes)

// Servidor
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})