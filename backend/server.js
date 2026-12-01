require('dotenv').config()

const express = require('express')
const cors = require('cors')
const conectarDB = require('./src/config/database')

const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.FRONTEND_URL || '*',
  })
)

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ mensaje: 'API funcionando' })
})

async function iniciarServidor() {
  await conectarDB()

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
  })
}

iniciarServidor().catch((error) => {
  console.error('Error al iniciar el servidor:', error)
  process.exit(1)
})

