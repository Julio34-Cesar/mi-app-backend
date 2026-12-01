
cat << 'EOF' > src/config/database.js
const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado exitosamente');
  } catch (error) {
    console.error('Error al conectar MongoDB:', error);
    process.exit(1);
  }
};

module.exports = conectarDB;
EOF


cat << 'EOF' > server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./src/config/database');

const app = express();
const PORT = process.env.PORT || 5000;

conectarDB();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API funcionando y conectada a MongoDB' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
EOF

