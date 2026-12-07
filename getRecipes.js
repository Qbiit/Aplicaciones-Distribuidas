const { MongoClient } = require("mongodb");

async function run() {
  const uri = "mongodb+srv://isaacunam2021_db_user:97yQKf0cbDGoXdxv@cluster0.ueayuql.mongodb.net/v";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db("myDatabase");
    const collection = database.collection("recipes");

    // {} vacío recupera todos los documentos de la colección
    const recipes = await collection.find({}).toArray();
    
    console.log("Recetas encontradas en la BD:");
    console.log(JSON.stringify(recipes, null, 2));
  } catch (err) {
    console.error("Error al recuperar recetas:", err);
  } finally {
    await client.close();
  }
}

run();