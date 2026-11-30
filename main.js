 const path = require("node:path") ;
 const fs = require("node:fs")
 const {EventEmitter} = require("node:events")
 const os = require("node:os")
//1


// function  logFilePath() {

//     console.log({
//         file:__filename ,
//         dir :path.dirname(__filename )
//     });
    
    
// }

// logFilePath()

//2

// function getFileName(filePath){

//    return path.basename(filePath) 
// }

// console.log(getFileName('/user/files/report.pdf'))

//3

// function buildPath(obj){

//     return path.format({
//         dir: obj.dir,
//         name: obj.name,
//         ext: obj.ext
//     })
// }

// console.log(buildPath({ dir:"/folder", name:"app", ext:".js"}))

//4

// function getExt(filePath){
//     return path.extname(filePath);

// }

// console.log(getExt( "/docs/readme.md"))

//5

// function parsePath(filePath){

// let parsed = path.parse(filePath) ;

// return {
//     Name : parsed.name ,
//     Ext :parsed.ext
// }

// }

// console.log(parsePath("/home/app/main.js"))

//6

// function isAbsolute(filePath){
//     return path.isAbsolute(filePath);
// }

// console.log(isAbsolute("./file.txt"))

//7

// function joinPath(...segments){

//     return path.join(...segments);

// }

// console.log(joinPath("src", "components", "App.js"))

//8

// function resolvePath(filePath){
//     return path.resolve(filePath);
// }

// console.log(resolvePath("./index.js"))

//9

// function joinTwoPaths(pathOne , pathTwo){
//    return path.join(pathOne , pathTwo)
// }

// console.log(joinTwoPaths('/folder1', 'folder2/file.txt'))


//10

// function deleteFile(filePath){

//     fs.unlink(filePath , (err)=>{

//         if(err){
//             console.log(err)
//         }else{
//             console.log(`${path.basename(filePath)} is deleted`)
//         }

//     })

// }
// const filePath = path.resolve("./file.txt")
// deleteFile(filePath);

//11

// function createFolder(filePath){
//     fs.mkdirSync(filePath);
//     console.log("success")
// }

// createFolder("./myFolder")

//12


const event = new EventEmitter();

// event.on("start" , ()=>{
//     console.log("Welcome event triggered!")
// })

// event.emit("start")

//13

// event.on("login" , (userName)=>{
//     console.log(`User logged in: ${userName}`)
// })

// event.emit("login" , "Ahmed")

//14

// const filePath = path.resolve("./file.txt")

// function readFile(filePath){

//     try {
//     const fileData = fs.readFileSync(filePath , "utf8") ;
//     console.log(fileData)
// } catch (error) {
//     console.log(error)
// }
// }

// readFile(filePath)

//15
// const filePath = path.resolve("./file.txt")

// function writeFile(path , content){

//     fs.writeFile(path , content , (err)=>{
// if(err){
//     console.log("error")
// }else{
//     console.log("File written successfully")
// }
//     })
// }
// writeFile(filePath , "test note")

//16

// function checkDir(filePath){
//     return fs.existsSync(filePath)
// }
// console.log(checkDir('./file.txt'))

//17

// function getSysteminfo(){

//     return{
//         Platform : os.platform() ,
//         Arch : os.arch()
//     }

// }

// console.log(getSysteminfo())

const bigDataPath = path.resolve("./bigData.txt");
const copyFileData = path.resolve("./copyData.txt");
let readFileStream = fs.createReadStream(bigDataPath , {encoding : "utf-8" , highWaterMark:1000});
let writeFileStream = fs.createReadStream(copyFileData , {encoding : "utf-8" , highWaterMark:1000});
//18






// readFileStream.on("data" , (chunk)=>{

//     console.log("======================")
//     console.log(chunk)
//     console.log("======================")

// })

// readFileStream.on("error" , (err)=>{
// console.log(err)
// })
// readFileStream.on("end" , ()=>{
// console.log("stream ended")
// })


//19



// function copyFile(source, destination) {
//     const readStream = fs.createReadStream(source);
//     const writeStream = fs.createWriteStream(destination);

//     readStream.on('data', (chunk) => {
//         writeStream.write(chunk);
//     });

//     readStream.on('end', () => {
//         writeStream.end();
//         console.log('File copied using streams');
//     });

//     readStream.on('error', (err) => {
//         console.log(err.message);
//     });

//     writeStream.on('error', (err) => {
//         console.log(err.message);
//     });
// }

// copyFile(bigDataPath , copyFileData);

 //20
// const fs = require('fs');
// const zlib = require('zlib');
// const { pipeline } = require('stream');

// function compressFile(source, destination) {
//     const readStream = fs.createReadStream(source);
//     const gzip = zlib.createGzip();
//     const writeStream = fs.createWriteStream(destination);

//     pipeline(readStream, gzip, writeStream, (err) => {
//         if (err) {
//             console.log(err.message);
//         } else {
//             console.log('File compressed successfully!');
//         }
//     });
// }

// compressFile('./data.txt', './data.txt.gz');
