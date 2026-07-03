import { MongoClient } from "mongodb";


const uri = process.env.MONGO_URL;
if (!uri) {
  throw new Error("Variável de ambiente Mongo_URL não definida");
}

const connection = await MongoClient.connect(uri);
console.log(connection.timeoutMS);