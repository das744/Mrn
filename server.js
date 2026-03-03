const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const { log } = require('console');
const port = process.env.PORT || 5000


app.use(express.json());
app.use(cors());

const uri = 'mongodb+srv://UserInfo:PxqID1wQXK0ySn2T@cluster0.y15ky.mongodb.net/?retryWrites=true&w=majority'

mongoose.connect(uri, {
    useNewUrlParser: true,
    // useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", function () {
  console.log("Connected successfully");
});


const todoRoutes = require('./routes/ToDoRoutes')

// use routes
app.use("/api/todo", todoRoutes);

app.get("/", (req, res) => res.send("Server up and running"));


app.listen(()=>console.log(`listening to the port ${port}`)
)

