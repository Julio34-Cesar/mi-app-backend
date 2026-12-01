const mongoose = require('mongoose')

const conectarDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI no está configurada')
  }

  await mongoose.connect(process.env.MONGODB_URI)
  console.log('MongoDB conectado correctamente')
}

module.exports = conectarDB
