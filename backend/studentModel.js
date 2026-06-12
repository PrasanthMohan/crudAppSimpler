import mongoose from "mongoose";

// schema creation
var studentSchema = mongoose.Schema({
  sname: String,
  sage: Number,
  splace: String
});

// var studentModel = mongoose.model("collection name",schemaname)
var stdModel = mongoose.model("student", studentSchema)

export default stdModel