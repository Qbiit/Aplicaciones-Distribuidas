const { MongoClient } = require("mongodb");

async function run() {
  const uri = "mongodb+srv://isaacunam2021_db_user:97yQKf0cbDGoXdxv@cluster0.ueayuql.mongodb.net/v";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db("myDatabase");
    const collection = database.collection("recipes");

    const newRecipes = [
      {
        name: "tacos al pastor",
        ingredients: ["pork", "pineapple", "corn tortilla", "onion", "cilantro"],
        prepTimeInMinutes: 45,
      },
      {
        name: "chilaquiles",
        ingredients: ["tortilla chips", "green salsa", "cheese", "cream", "egg"],
        prepTimeInMinutes: 25,
      }
    ];

    const result = await collection.insertMany(newRecipes);
    console.log(`${result.insertedCount} recetas agregadas correctamente.`);
  } catch (err) {
    console.error("Error al insertar recetas:", err);
  } finally {
    await client.close();
  }
}

run();