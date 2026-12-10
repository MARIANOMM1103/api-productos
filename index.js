import express from 'express'
import productosRouter from './routes/productos.routes.js'
import categoriasRouter from './routes/categorias.routes.js'

const app = express()
app.use(express.json())

app.use(productosRouter)
app.use(categoriasRouter)

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`API lista en http://localhost:${port}`))
