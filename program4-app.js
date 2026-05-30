const { MongoClient, ObjectId } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'College';

const client = new MongoClient(url);

async function connectDB() {
  await client.connect();
  console.log("Connected");
}

async function insertStudent(student) {
  const db = client.db(dbName);
  await db.collection('student').insertOne(student);
}

async function findAllStudents() {
  const db = client.db(dbName);
  const students =
    await db.collection('student').find({}).toArray();

  console.log(students);
}

async function updateStudent() {
  const db = client.db(dbName);

  await db.collection('student').updateOne(
    { _id: new ObjectId('PUT_ID_HERE') },
    { $set: { Dept: "CSE" } }
  );
}

async function deleteStudent(id) {
  const db = client.db(dbName);

  await db.collection('student').deleteOne(
    { _id: new ObjectId(id) }
  );
}

connectDB().then(async () => {

  await insertStudent({
    name: 'Monisha',
    age: 18,
    cgpa: 6.38,
    Dept: 'CSE'
  });

  await findAllStudents();

  await updateStudent();

  await deleteStudent('PUT_ID_HERE');

  client.close();
});

/*
========== HOW TO RUN (Program 4 - MongoDB CRUD / Node) ==========
1) Start MongoDB server:
     sudo systemctl start mongod      (or run: mongod)
2) Install the driver (first time only):
     npm init -y
     npm install mongodb
3) Run:
     node program4-app.js
Note: 'PUT_ID_HERE' is a placeholder. For update/delete, copy a
real _id printed by findAllStudents() and paste it there.
=================================================================
*/
