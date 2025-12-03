const path = require('path');
const fs = require('fs');

console.log(path.dirname(__dirname))
console.log(__dirname)
console.log(path.basename(__filename))
console.log(path.extname(__filename))
// console.log('Calling paths')



const folderJoin = path.basename(__dirname)
console.log(folderJoin)

// checking file system with async
// const fileJoin = path.join(folderJoin,'imagesAsync.txt');
// console.log(fileJoin)
// fs.unlink(fileJoin,(error)=>{
//     if(!error){
//         console.log("File deleted successfully")
//     }else{
//         console.log("File not deleted")
//     }
// })
// fs.access(fileJoin,(error)=>{
//     if(!error){

// fs.readFile(fileJoin,(error,res)=>{
//     if(!error){
//         console.log("File read successfully "+res)
//         fs.appendFile(fileJoin,"additional work  ",(error)=>{
//             if(!error){
// console.log('file appended successfully')
//             }else{
//                 console.log("File not appended")
//             }
//         })
//     }else{
//         console.log("File not read")
//     }
// })


//     }else{
//        let content = "Helo world";
//        console.log(fileJoin)
//        console.log(content)
//       fs.writeFile(fileJoin,content,(error)=>{
//         if(!error){
//             console.log("Folder created")
//         }else{
//             console.log("Folder not created")
//         }
//       })
//     }
// })

 
 
// checking file system with sync

const fileJoin = path.join(folderJoin,'imagesSync.txt');

if(!fs.existsSync(fileJoin)){
    let content = "Helo world";
    fs.writeFileSync(fileJoin,content);
   let data = fs.readFileSync(fileJoin,'utf-8')
   console.log(data)
  data = fs.appendFileSync(fileJoin,"  additional data")
    data = fs.readFileSync(fileJoin,'utf-8')
   console.log(data)
}else{
    fs.unlinkSync(fileJoin)
}
