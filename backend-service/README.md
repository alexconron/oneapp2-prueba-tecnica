# Backend Service - Survey API

Servicio RESTful construido con Express.js y Serverless Framework para gestionar las respuestas de la encuesta técnica.

## 🛠️ Stack Tecnológico

- **Runtime**: Node.js 18.x
- **Framework**: Express.js
- **Database**: SQLite (`better-sqlite3`)
- **Despliegue**: Serverless Framework (Offline para local, AWS Lambda compatible)

## 🚀 Configuración y Ejecución

### 1. Instalación de dependencias

```bash
npm install
```

### 2. Ejecutar en local

```bash
npm run dev
```

El servicio se levantará en el puerto **4001**.
Base URL local: `http://localhost:4001/dev/backend` (definido en `serverless.yml`).

## 💾 Base de Datos

El proyecto utiliza **SQLite** como base de datos local.

- El archivo de BD se crea en: `./data/app.db`
- **Migraciones Automáticas**: Al iniciar la aplicación, el sistema verifica y ejecuta el script de migración ubicado en `migrations/001_create_responses.sql` si la tabla no existe.
- **Reiniciar BD**: Para reiniciar la base de datos desde cero, simplemente elimina el archivo `./data/app.db` y reinicia el servidor.

### Esquema de Datos (`responses`)

| Columna           | Tipo      | Restricciones             |
| ----------------- | --------- | ------------------------- |
| id                | INTEGER   | PK, Auto Increment        |
| email             | TEXT      | Unique, Not Null          |
| motivation_text   | TEXT      | Nullable                  |
| favorite_language | TEXT      | Not Null, Check (List)    |
| created_at        | TIMESTAMP | Default Current Timestamp |

## 🔌 API Reference

### Crear Respuesta

**POST** `/responses`

```json
{
  "email": "dev@example.com",
  "favorite_language": "Python",
  "motivation_text": "Me gusta la IA"
}
```

### Obtener Estadísticas

**GET** `/responses/stats`
Retorna la distribución de lenguajes favoritos.

### Obtener Recientes

**GET** `/responses/recent`
Retorna las últimas 5 respuestas para el dashboard.

### Contar Totales

**GET** `/responses/count`
Retorna `{ total: number }`.

### Obtener Detalle por Email

**GET** `/responses/:email`
Retorna el detalle completo de una respuesta específica (incluyendo el texto de motivación).
