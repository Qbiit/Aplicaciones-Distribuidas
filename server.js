const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json()); // Middleware para recibir JSON en el body

const uri = "mongodb+srv://isaacunam2021_db_user:97yQKf0cbDGoXdxv@cluster0.ueayuql.mongodb.net/v";
const client = new MongoClient(uri);

let collection;

// Conectar a MongoDB una sola vez al iniciar el servidor
async function connectDB() {
  await client.connect();
  const database = client.db("myDatabase");
  collection = database.collection("recipes");
  console.log("Conectado a MongoDB Atlas");
}

// RETO 9: Servicio POST para agregar una o varias recetas desde un JSON
app.post("/recipes/add", async (req, res) => {
  try {
    const data = req.body;

    // Permite recibir tanto un arreglo de recetas como un solo objeto receta
    if (Array.isArray(data)) {
      const result = await collection.insertMany(data);
      res.status(201).json({
        mensaje: `${result.insertedCount} recetas agregadas correctamente`,
        ids: result.insertedIds,
      });
    } else if (data && typeof data === "object" && Object.keys(data).length > 0) {
      const result = await collection.insertOne(data);
      res.status(201).json({
        mensaje: "Receta agregada correctamente",
        id: result.insertedId,
      });
    } else {
      res.status(400).json({ error: "Envía un objeto o arreglo JSON válido" });
    }
  } catch (err) {
    res.status(500).json({ error: "Error al guardar en la BD", detalle: err.message });
  }
});

// RETO 10: Servicio GET para recuperar todas las recetas en formato JSON
app.get("/recipes/recover", async (req, res) => {
  try {
    const recipes = await collection.find({}).toArray();
    res.status(200).json(recipes);
  } catch (err) {
    res.status(500).json({ error: "Error al consultar la BD", detalle: err.message });
  }
});

const PORT = 3000;
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("Fallo al iniciar:", err));