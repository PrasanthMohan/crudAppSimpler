// 1.install mongoose => npm i mongoose
// import mongoose
import mongoose from "mongoose";
// mongoose.connect("url").then(()=>{}).catch(()=>{})
mongoose
  .connect("mongodb.net:27017,ac-aoao9t3-shard-00-01.wkfzpn0.mongodb.net:27017,ac-aoao9t3-shard-00-02.wkfzpn0.mongodb.net:27017/?ssl=true&replicaSet=atlas-wm1x1p-shard-0&authSource=admin&appName=Cluster0",
  )
  .then(() => {
    console.log("Db connected");
  })
  .catch((err) => {
    console.log(err);
  });