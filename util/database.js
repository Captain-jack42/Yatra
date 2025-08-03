const mongo = require("mongodb");
const MongoClient = mongo.MongoClient;
const url = 'hidden id and password';

let _db;

const mongoConnect = (callback)=>{
  MongoClient.connect(url)
  .then((client)=>{
    console.log("Connected to Database"); 
    _db = client.db('yatra');
    callback(client);
  })
  .catch((err)=>{
    console.log(err);
  });
};

const getDB = () =>{
  if(!_db){
    throw new Error('mongo not connected');
  }
  return _db;
}

exports.mongoConnect = mongoConnect;

exports.getDB = getDB;
