const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()
const app = express()
const port = process.env.PORT || 5000



app.use(cors())
app.use(express.json())





const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.u8prwai.mongodb.net/?appName=Cluster0`;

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
    await client.connect();

    // all collaction
const CoffeeCollaction = client.db("coffeeDB").collection("coffees")


// coffee store post api
app.post('/coffees', async(req,res) => {
    const newCoffee = req.body
    const result = await CoffeeCollaction.insertOne(newCoffee)
    res.send(result)
})



app.get('/coffees', async(req, res) => {
    const result = await CoffeeCollaction.find().toArray()
    res.send(result)
})


app.delete('/deleteCoffee/:id', async(req, res) => {
    const id = req.params.id
    const queary = {_id: new ObjectId(id)}
    const result = await CoffeeCollaction.deleteOne(queary)
    res.send(result)
})


app.get('/coffeeDetails/:id', async(req, res) => {
    const id = req.params.id
    const queary = {_id: new ObjectId(id)}
    const result = await CoffeeCollaction.findOne(queary)
    res.send(result)
})


app.put('/updateCoffee/:id', async(req, res) => {
    const id = req.params.id
    const fiter = {_id: new ObjectId(id)}
    const options = {upsert: true}
    const updateCoffee = req.body
    const updateDoc = {$set: updateCoffee}
    const result = await CoffeeCollaction.updateOne(fiter,updateDoc,options)
    res.send(result)
})










    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);













app.get('/', (req, res) => {
  res.send('Coffee Store Server is Running ☕!')
})

app.listen(port, () => {
  console.log(`Coffee Store Server is Running ☕ listening on port ${port}`)
})