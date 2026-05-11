# Like Me - Backend (Parte 1)

API REST para la aplicación Like Me.

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Editar `.env` con tus datos de PostgreSQL

## Requisitos

- Node.js
- PostgreSQL
- Base de datos `likeme` con tabla `posts`

## Estructura de la tabla `posts`

```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255),
  img VARCHAR(255),
  descripcion TEXT,
  likes INTEGER DEFAULT 0
);
```

## Ejecución

```bash
node index.js
```

El servidor correrá en `http://localhost:3000`

## Endpoints

### GET /posts
Obtiene todos los posts

### POST /posts
Crea un nuevo post
```json
{
  "titulo": "Mi post",
  "img": "url-imagen",
  "descripcion": "Descripción del post"
}
```

### PUT /posts/like/:id
Incrementa los likes de un post

### DELETE /posts/:id
Elimina un post (Parte 2)
