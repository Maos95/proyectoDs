## 1. Descripción General

Este proyecto implementa un servidor en **Node.js con Express** que recibe datos de registro desde un formulario HTML.  
El cliente (frontend) envía los datos mediante `fetch` en formato JSON y el servidor responde en JSON indicando éxito o errores de validación.

---

## 2. Estructura del Proyecto

Proyecto/
├─ server.js
├─ documentacion-clase1.md
└─ public/
├─ index.html
└─ (otros archivos estáticos: css, imágenes, etc.)

yaml
Copiar código

---

## 3. Endpoints

### `POST /validar-registro`

- **Request (JSON):**
  ```json
  {
    "nombre": "Juan",
    "email": "juan@ejemplo.com",
    "password": "Password123"
  }
  Response Éxito (200):
  ```

json
Copiar código
{
"success": true,
"mensaje": "Validación inicial OK."
}
Response Error (400):

json
Copiar código
{
"success": false,
"errores": {
"password": "La contraseña debe tener mínimo 8 caracteres y al menos 1 mayúscula."
}
} 4. Regex Usadas
Validación de Email
regex
Copiar código
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
Explicación:

^[^\s@]+ → uno o más caracteres válidos antes del @.

@ → obliga el símbolo arroba.

[^\s@]+ → dominio válido sin espacios ni @.

\. → punto obligatorio.

[^\s@]+$ → extensión del dominio (ej. .com, .mx).

Validación de Contraseña
regex
Copiar código
/^(?=.\*[A-Z]).{8,}$/

Validación Extra

La validación adicional implementada fue:

Contraseña debe contener al menos una mayúscula y tener mínimo 8 caracteres.

Esta regla está validada en frontend (HTML5 con pattern) y en backend (regex en server.js) para mayor seguridad.

6. Pruebas Realizadas
   Navegador

Datos válidos:

nombre=Juan, email=juan@ejemplo.com, password=Abcdefgh

Resultado: alert con “✔ Éxito: Validación inicial OK.”

Datos inválidos:

password=abcdefgh (sin mayúscula)

Resultado: alert con “✖ Errores: password: La contraseña debe tener mínimo 8 caracteres y al menos 1 mayúscula.”

Postman

Correcto (200 OK):

{
"success": true,
"mensaje": "Validación inicial OK."
}

Incorrecto (400 Bad Request):

{
"success": false,
"errores": {
"password": "La contraseña debe tener mínimo 8 caracteres y al menos 1 mayúscula."
}
}
