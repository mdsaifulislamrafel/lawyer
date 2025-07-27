const express = require('express')
const cors = require('cors');
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 5002


// middleware
app.use(cors(

  {
    origin: ["http://localhost:5173", "https://lawyer.lenscafestudio.com"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    withCredentials: true,
  }

))

app.use(express.json())


const uri = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.2lraink.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)


    const llbLow = client.db('llbDB').collection('fromData');
    // const userCollection = client.db('userDB').collection('user');

    app.post('/fromData', async (req, res) => {
      const fromData = req.body;
      const result = await llbLow.insertOne(fromData);
      res.send(result);
    });
    






    app.get('/fromData', async (req, res) => {
      const allFromData = await llbLow.find({}).toArray();
      res.send(allFromData);
    });

    app.delete('/fromData/:id', async (req, res) => {
      const id = req.params.id;  // Use params instead of query
      const query = { _id: new ObjectId(id) };
      const result = await llbLow.deleteOne(query);
      res.send(result);
    });


    // Send a ping to confirm a successful connection

    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})