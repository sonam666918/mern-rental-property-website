const express = require("express");
const router = express.Router();
const Property = require("../models/Property");

router.get("/all", async (req,res)=>{
const data = await Property.find();
res.json(data);
});

router.post("/add", async (req,res)=>{
const property = new Property(req.body);
await property.save();
res.json(property);
});

module.exports = router;


router.put("/update/:id", async (req,res)=>{
  const property = await Property.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(property);
});

router.delete("/delete/:id", async (req,res)=>{
  await Property.findByIdAndDelete(req.params.id);
  res.json({message:"Property deleted"});
});