const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Rutas existentes (/, /info) - mantén

// Nueva ruta POST para validación inicial
app.post("/validar-registro", (req, res) => {
  const { nombre, email, password } = req.body;

  const errores = {};

  // Validación nombre
  if (!nombre || nombre.trim().length < 2) {
    errores.nombre = "El nombre debe tener al menos 2 caracteres.";
  }

  // Validación email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errores.email = "Email inválido.";
  }

  // Validación password
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
  if (!password || !passwordRegex.test(password)) {
    errores.password = "Contraseña débil (mín. 8 chars, mayús, minús, número).";
  }

  if (Object.keys(errores).length > 0) {
    res.status(400).json({ success: false, errores });
  } else {
    res.status(200).json({ success: true, mensaje: "Validación inicial OK." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
