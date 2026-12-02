const MongoClient = require('mongodb').MongoClient;
const assert = require('assert');

async function listDatabases(client) {
  const databasesList = await client.db().admin().listDatabases();

  console.log("Databases:");
  databasesList.databases.forEach(db => console.log(` - ${db.name}`));
};

async function main() {
  //const uri = "mongodb+srv://nsierrar_db_user:uMHHpexnNwxqpYYp@cluster0.wkoizfm.mongodb.net/";
  const uri= "mongodb://isaacunam2021_db_user:97yQKf0cbDGoXdxv@ac-l1oazdq-shard-00-00.ueayuql.mongodb.net:27017,ac-l1oazdq-shard-00-01.ueayuql.mongodb.net:27017,ac-l1oazdq-shard-00-02.ueayuql.mongodb.net:27017/?ssl=true&replicaSet=atlas-ceb8kb-shard-0&authSource=admin";

  const client = new MongoClient(uri);

  try {
    // Connect to the MongoDB cluster
    await client.connect();

    // Make the appropriate DB calls
    await listDatabases(client);

  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
