// const registerUser = require('./registartion');
// const os = require('os');
// const fs = require('fs');
// const express=require('express');


// function sayHello(){
//     console.log("hello world");
// }
// sayHello();

// const isExisting = registerUser.CheckForUser();
//  if(isExisting === false){
//     console.log("User is already existing");
//  }else{
// registerUser.registerUser()
//  }

//Modules
//registration
//login
//instafeed

// console.log(os.hostname());
// console.log(os.freemem());

// fs.writeFile('sample.txt','Testing Fs module',(err)=>{
//     if(err){
//         console.log("Error occured");
//     }else{
//         console.log("File created successfully");
        
//     }
   
// })

// fs.readFile("./sample.txt",'utf8',(err,data)=>{
//     if(err){
//         console.log("Error occured");
//         return
//     }
//     console.log('Data in file: ',data);
// })

// //Node pacakage manager(npm)
// const app=express();
// app.get('/',(req,res)=>{
//     console.log(req);
//     res.send("Hey ,welcome to the server")

// })
// app.get('/saybye',(req,res)=>{
//     console.log("Incoming request");
//     res.send("okay,boyyy!");


// })

// app.post('/saybye',(req,res)=>{
//     console.log("Post Route");
//     res.send("Post Route");

// });

// app.post('/propose',(req,res)=>{
//     console.log("post route");
//     res.send("post route");

// })
// app.put('/updateUserDeatils',(req,res)=>{
//     console.log('Post User details route');
//     res.send("Post User Details Route");
// })



// app.listen(3000,()=>{
//     console.log("Your server is running");
    
// });


// //REST API ARCHITECTURE

// //create-post
// //read-get route
// //update-update route
// //delete-delete route

