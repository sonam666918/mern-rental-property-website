const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const propertyRoutes = require("./routes/propertyRoutes");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/rentdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.get("/",(req,res)=>{
res.send("House Rent Server Running");
});

app.use("/property",propertyRoutes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});
const authRoutes = require("./routes/authRoutes");
app.use("/auth",authRoutes);