import express from 'express'
import dotenv from 'dotenv'
import notasRoutes from './routes/notas_clinicas.routes.js'
import inventarioRoutes from './routes/inventario.routes.js'
import diagnosticoRoutes from './routes/diagnostico.routes.js'

dotenv.config()
const app = express()
app.use(express.json())

app.get('/ping', (req, res) => res.json({ message: 'pong' }))

app.use('/notas_clinicas', notasRoutes)
app.use('/inventario', inventarioRoutes)
app.use('/diagnostico', diagnosticoRoutes)

app.listen(process.env.PORT || 3000, () => {
console.log(`Server running on port ${process.env.PORT || 3000}`)
})
