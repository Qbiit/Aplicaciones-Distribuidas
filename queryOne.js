const { MongoClient } = require('mongodb');

const uri = "mongodb://isaacunam2021_db_user:97yQKf0cbDGoXdxv@ac-l1oazdq-shard-00-00.ueayuql.mongodb.net:27017,ac-l1oazdq-shard-00-01.ueayuql.mongodb.net:27017,ac-l1oazdq-shard-00-02.ueayuql.mongodb.net:27017/?ssl=true&replicaSet=atlas-ceb8kb-shard-0&authSource=admin";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("DB Conn");

    const collection = client.db("sample_mflix").collection("movies");
    const cursor = collection.find({}).limit(5);

    for await (const doc of cursor) {
      console.log(JSON.stringify(doc, null, 4));
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
