import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Rutas
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener posts");
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body;

    const query = `
      INSERT INTO posts (titulo, img, descripcion)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [titulo, img, descripcion];

    const result = await pool.query(query, values);

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al crear post");
  }
});

app.put("/posts/like/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      UPDATE posts
      SET likes = likes + 1
      WHERE id = $1
      RETURNING *;
    `;

    const result = await pool.query(query, [id]);

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al dar like");
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM posts WHERE id = $1", [id]);

    res.send("Post eliminado correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al eliminar post");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});