const express = require('express')
const cors = require('cors')
const conectarDB = require('./src/config/database')

const app = express()

app.use(
  cors({
    origin: 'https://mi-app-frontend-psi.vercel.app',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
)

app.use(express.json())

app.get('/', (request, response) => {
  response.json({ mensaje: 'API funcionando' })
})

async function iniciarServidor() {
  await conectarDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
  })
}

iniciarServidor().catch((error) => {
  console.error('Error al iniciar el servidor:', error)
  process.exit(1)
})

