const path = require("node:path");
const http = require("node:http");
const fs = require("node:fs");
const { json } = require("node:stream/consumers");

const usersFile = path.resolve("users.json");

let usersData = JSON.parse(fs.readFileSync(usersFile, "utf8"))

const server = http.createServer((req , res)=>{

    const {url , method} = req ;
   

    if(url == "/signup" && method == "POST"){
 let bodyData = ""
 req.on("data" , (chunk)=>{
  bodyData+= String(chunk) ;
        })
  
        req.on("end" , ()=>{
         bodyData = JSON.parse(bodyData)
          let user =  usersData.find((users)=> users.email == bodyData.email);
          if(user){
            res.writeHead(409)
            res.end("email is already exist")
            return
          }else{

            usersData.push(bodyData)
            fs.writeFileSync(usersFile , JSON.stringify(usersData) )
              res.writeHead(201)
            res.end("created")
          }
        })




    }
else if (url.startsWith("/update/") && method == "PATCH") {

    const id = url.split("/")[2];

    console.log(id);
 let bodyData = ""
 req.on("data" , (chunk)=>{
  bodyData+= String(chunk) ;
        })
  
        req.on("end" , ()=>{
         bodyData = JSON.parse(bodyData)
          let user =  usersData.find((users)=> users.id == id);
          if(user){
      let updatedUser =  Object.assign(user , bodyData) ;
       usersData.map((user)=> user.id == id ? user == updatedUser:"")
        fs.writeFileSync(usersFile , JSON.stringify(usersData) )
        res.end("updated")
          }else{
 res.end("invalid id")
          }
        })

    }
else if (url.startsWith("/delete/") && method == "DELETE") {

    let id = url.split("/")[2];

         
          let user =  usersData.find((users)=> users.id == id);
          if(user){
     console.log(user)
      usersData  =  usersData.filter((user)=> user.id!=id)
      console.log(usersData)
        fs.writeFileSync(usersFile , JSON.stringify(usersData) )
        res.end("deleted")
          }else{
 res.end("invalid id")
          }
     

    }
else if (url =="/allUsers" && method == "GET") {

    

 res.writeHead(200, {
    "Content-Type": "application/json"
})
res.end(JSON.stringify(usersData));
  
     

    }
else if (url.startsWith("/user/") && method == "GET") {

    let id = url.split("/")[2];

         
          let user =  usersData.find((users)=> users.id == id);
          if(user){
  res.writeHead(200, {
    "Content-Type": "application/json"
})
res.end(JSON.stringify(user));
          }else{
 res.end("invalid id")
          }
     

    }


})

server.listen(3000, ()=>{
    console.log("app is running on port 3000")
})

//postman link
// https://solar-firefly-950636.postman.co/workspace/mohamed~e309f90e-f8b3-444d-897f-3342362f10a7/collection/24681013-5e42f439-3232-45d4-8f7f-8742205257aa?action=share&source=copy-link&creator=24681013