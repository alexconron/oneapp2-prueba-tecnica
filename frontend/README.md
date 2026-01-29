# Frontend - Encuesta y Dashboard

Aplicación web desarrollada con Next.js 14 que sirve como interfaz de usuario para el sistema de encuestas.

## 🌟 Características

- **Formulario de Encuesta**:
  - Validaciones de campos en tiempo real.
  - Diseño responsivo y animado.
  - Feedback visual de éxito/error.

- **Dashboard**:
  - Visualización de datos en tiempo real.
  - Gráficos de barras interactivos (CSS puro/Tailwind).
  - Detalle de respuestas on-click.

## 🛠️ Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Estilos**: Tailwind CSS
- **Iconos**: Lucide React
- **HTTP Client**: Fetch API (wrapper custom)

## 🚀 Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

## ⚙️ Variables de Entorno

Para conectar con el backend, crea un archivo `.env.local` en la raíz del proyecto (si no existe) y configura la URL base:

```bash
NEXT_PUBLIC_API_BASE="http://localhost:4001/dev/backend"
```

## 📄 Páginas Disponibles

- **`/` (Home)**: Formulario público para completar la encuesta.
- **`/dashboard`**: Panel administrativo para visualizar estadísticas y respuestas en tiempo real.
