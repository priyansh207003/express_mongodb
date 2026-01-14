const { MongoClient } = require('mongodb');
let dbConnectionUrl = 'mongodb://127.0.0.1:27017'
const client = new MongoClient(dbConnectionUrl);

// create db connection
let dbConnection =async()=>{
  await client.connect();
  let db =client.db("Mongodb-project-1");
  return db;
}
module.exports = {dbConnection};
