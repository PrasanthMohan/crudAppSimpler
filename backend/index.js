// 1.npm init
// 2. npm i express
// 3.created index.js file
// Importing express
import express from "express";

// Importing cors
import cors from "cors";

import "./db.js";

import stdModel from "./studentModel.js";

// Initialization of express
var app = express();

// middleware
app.use(express.json());

app.use(cors());

// api
// app.get("url",callbackfunction(req,res)=>{})
app.get("/a", (req, res) => {
  res.send("Hello from Server");
});


// api to add student data to db
app.post("/", async (req, res) => {
  try {
    await stdModel(req.body).save();
    res.send("Student Data added");
  } catch (error) {
    console.log(error);
  }
});



// api to get all data from the collection
app.get("/", async (req, res) => {
  try {
    var data = await stdModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
  }
});




// api to delete data from the collection
app.delete("/:id", async (req, res) => {
  try {
    await stdModel.findByIdAndDelete(req.params.id);
    res.send("data deleted");
  } catch (error) {
    console.log(error);
  }
});

// to update the data from the collection
app.put("/:id", async (req, res) => {
  try {
    await stdModel.findByIdAndUpdate(req.params.id, req.body);
    res.send("Data updated")
  } catch (error) {
    console.log(error)
  }
});

// Server in listenting mode
var port = 3003;
app.listen(port, () => {
  console.log(`Server is running in ${port}`);
});