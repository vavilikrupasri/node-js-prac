const express = require('express');
const cors=require('cors');
const app=express();
const mysql=require('mysql2');
app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'krupasri@123',
    database:'todo'

})

db.connect((err)=>{
    if(err){
        console.log("Error connecting to the database");
        return
    }
    console.log("Connected with database");
   

})

app.get('/' , (req,res)=>{
    console.log('Default Route');
    db.query('select * from todoItems',(err,res)=>{
         if(err){
            console.log('Error occured',err);
            return
        }
            console.log("Data: ",res);
        
         
    })
    })


app.post('/add-item',(req,res)=>{
    console.log(req.body);
    // res.json({ success: true, item: req.body });
  
    db.query(`insert into todoItems(itemDescription) values('${req.body.text}')`,(err,results)=>{
        if(err){
            console.log('Error occured',err);
            return
        }
            console.log("Created Successfully");
        
          res.send("added successfully");
    })
})
app.listen(4000,()=>{                                          //server run avvadaniki app.listen vaduthamu
    console.log("server started running on port 4000");
})