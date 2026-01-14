let express = require('express');
const { dbConnection } = require('./dbConnection');
let app= express();
app.use(express.json());

app.get('/student-read',async(req,res)=>{
  let mydb = await dbConnection();
  let studentCollection = mydb.collection('students');
  let data = await studentCollection.find().toArray();
    let resobj ={
    status:1,
    msg:"Student list",
    data:data
  }
  res.send(resobj);
})

app.post('/student-insert',async(req,res)=>{
  
    let mydb = await dbConnection();
    let studentCollection = mydb.collection('students');
    let{Name,Email} = req.body;
    let Existstudent = await studentCollection.findOne({Email});
    //if not exist
    if(Existstudent){
      return res.send({
        status:0,
        msg:"Email already exist"
      });
    }
    //Insert New student
    await studentCollection.insertOne({Name,Email});
    let data = await studentCollection.find().toArray();
    res.send({
      status:1,
      msg:"Student inserted ",
      insertres
    })
  
})
const { ObjectId } = require('mongodb');
app.delete('/student-delete/:id',async(req,res)=>{
  let {id} = req.params;
  let mydb = await dbConnection();
  let studentCollection = mydb.collection('students');
  let delres = await studentCollection.deleteOne({_id: new ObjectId(id)});
  let resobj={
    status:1,
    msg:"Data delete",
    delres:delres
  }
  res.send(resobj);
})
app.put('/student-update/:id',async(req,res)=>{
  let {id} = req.params;
  let {Name,Email} = req.body;
  let obj={};
  if(Name!==""&& Name!==undefined && Name!==null){
    obj['Name'] = Name;
  }
  if(Email!==""&&Email!==undefined && Email!==null){
    obj['Email'] = Email;
  }
  let mydb = await dbConnection();
  let studentCollection = mydb.collection('students');
  let upres = await studentCollection.updateOne({_id: new ObjectId(id)},{$set:{Name,Email}});
  let resobj = {
    status:1,
    msg:"Data Updated",
    upres:upres
  }
  res.send(resobj);
})
app.listen('5000');