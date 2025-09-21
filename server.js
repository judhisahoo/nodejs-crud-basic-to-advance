 const server = require("express");
 const fs = require("fs");

 const bodyParser = require("body-parser");
const express = require("express");
 const app = server();
 const PORT = 5000;

 app.use(bodyParser.json());
 app.use(express.static("public"));

 let data = require("./data.json");
const json = require("body-parser/lib/types/json");


 /// get all item
 app.get("/api/v1/items",(req,res)=>{
  res.json(data);
 });


 //Get details
app.get("/api/v1/items/:id",(req,res)=>{
  const {id} = req.params;
  foundItem  = data.find(item=>item.id === id);

});

 //Create Item
 app.post("/api/v1/items",(req,res)=>{
  const newItem = {id: Date.now(),...req.body};
  data.push(newItem);
  fs.writeFileSync("./data.json",JSON.stringify(data,null,2));
  res.status(201).json(newItem);
 })

 // update itemm
 app.put("/api/v1/items/:id",(req,res)=>{
  const { id } = req.params;
  const index = data.findIndex(item=> item.id==id);
  if(index !== -1){
    data[index] = {...data[index], ...req.body};
 
    fs.writeFileSync("./data.json",JSON.stringify(data,null,2));
    res.status(201).json(data[index]);
  }else{
    res.status(404).json({"message":"Item not found"});
  }
 });

 //delete item
 app.delete("/api/v1/items/:id",(req,res)=>{
  const { id } = req.params;
  const index = data.findIndex(item=>item.id == id);

  if(index  !== -1){
    data = data.filter(item=>item.id != id);
    fs.writeFileSync("./data.json",JSON.stringify(data,null,2));
    res.status(201).json({"message":"Select data deleted successfully."});
  }else{
    res.status(404).json({"message":"Item not found"});
  }
 })

 app.listen(PORT, ()=>console.log(`Server running at http://localhost:${PORT}`));