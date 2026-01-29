# Sistema de Encuestas Dev - Prueba Técnica

Este repositorio contiene la solución a la prueba técnica para el rol de Desarrollador Full Stack. La aplicación consiste en un sistema de encuestas para desarrolladores con un dashboard administrativo para visualizar las respuestas.

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 14, Tailwind CSS, Lucide React (Iconos).
- **Backend**: Node.js, Express.js (adaptado para AWS Lambda vía Serverless Framework).
- **Base de Datos**: SQLite (gestionado localmente con `better-sqlite3`).

## 📋 Características Implementadas

### Formulario de Encuesta

- Validación de correo electrónico (formato y unicidad).
- Preguntas obligatorias y opcionales.
- Interfaz moderna y animada.

### Dashboard Administrativo

- Contadores en tiempo real (Total de respuestas).
- Gráficos de barras para estadísticas de lenguajes favoritos.
- Lista de actividad reciente con detalles expandibles.
- Navegación fluida entre el formulario y el dashboard.

## 🛠️ Instrucciones de Instalación y Ejecución

Sigue estos pasos para levantar el entorno de desarrollo completo.

### Requisitos Previos

- Node.js v18.x (Recomendado usar `nvm`)
- npm

### 1. Configurar y Ejecutar el Backend

El backend debe ejecutarse primero para que el frontend pueda conectarse.

```bash
cd backend-service
npm install

# Iniciar servidor en modo offline (local)
npm run dev
```

El servidor iniciará en `http://localhost:4001`.
**Nota**: La base de datos SQLite se inicializará automáticamente y se creará el archivo `backend-service/data/app.db`.

### 2. Configurar y Ejecutar el Frontend

En una nueva terminal:

```bash
cd frontend
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:3000`.

## 📂 Estructura del Proyecto

```
/
├── backend-service/
│   ├── migrations/      # Scripts SQL de inicialización
│   ├── src/
│   │   ├── controllers/ # Lógica de los endpoints
│   │   ├── db/          # Conexión a SQLite Configuración
│   │   └── repositories/# Acceso a datos
│   └── serverless.yml   # Configuración de despliegue
│
├── frontend/
│   ├── src/app/
│   │   ├── dashboard/   # Página de estadísticas
│   │   └── page.tsx     # Formulario principal
│   └── ...
```

## 🔌 API Endpoints Documentación

El backend expone los siguientes endpoints REST (Prefijo base: `/dev/backend`):

| Método | Endpoint            | Descripción                                                                        |
| ------ | ------------------- | ---------------------------------------------------------------------------------- |
| POST   | `/responses`        | Crea una nueva respuesta. Requiere `{ email, favorite_language, motivation_text }` |
| GET    | `/responses/count`  | Retorna el total de respuestas recibidas.                                          |
| GET    | `/responses/recent` | Retorna las últimas 5 respuestas simplificadas.                                    |
| GET    | `/responses/stats`  | Retorna el conteo de votos por lenguaje.                                           |
| GET    | `/responses/:email` | Retorna el detalle completo de una respuesta específica.                           |

---

Desarrollado como parte de la prueba técnica de ingreso.
