# 🦜 PollyGlot

Traductor de texto impulsado por inteligencia artificial. Elegís el texto, seleccionás el idioma destino (francés, español o japonés), y PollyGlot te devuelve la traducción al instante.

## 📸 Vista previa

La app simula una interfaz móvil (390×780px) con un header decorativo, un campo de texto, selector de idioma con banderas y un botón de traducción.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (con nesting nativo), JavaScript ES Modules
- **Backend:** Node.js + Express
- **API:** Groq (compatible con OpenAI SDK)
- **Build tool:** Vite

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm start
```

El servidor arranca en `http://localhost:3000`.

## 📁 Estructura del proyecto

```
pollyglot/
├── assets/          # Imágenes (logo, banderas, mapa)
├── .env             # Variables de entorno (API key)
├── index.html       # Entry point HTML
├── index.css        # Estilos (CSS nesting)
├── index.js         # Lógica del frontend
├── server.js        # Proxy backend (Express)
├── package.json     # Dependencias y scripts
└── vite.config.js   # Configuración de Vite
```

## ⚙️ Configuración

El archivo `.env` contiene las variables necesarias:

```env
OPENAI_API_BASE_URL = "https://api.groq.com/openai/v1"
AI_MODEL = "openai/gpt-oss-20b"
OPENAI_API_KEY = "tu-api-key-aquí"
```

> **Nota:** La API key nunca se expone al cliente. El backend (`server.js`) actúa como proxy seguro.

## 📄 Licencia

Proyecto educativo creado como parte del [Scrimba Fullstack Developer Path](https://scrimba.com/fullstack-path-c0fullstack).
