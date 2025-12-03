
// const zlib = require('zlib');

// const word = "helow wordl";
//   let Compressed;
//   async function chnaging(){
// await zlib.gzip(word,(error,data)=>{
    
//     console.log("Compressed:", data);
//   Compressed = data
//   zlib.gunzip(Compressed,(error,res)=>{
//     console.log("Decompressed:", res.toString());
// })
// })



//   }

// chnaging();

let crypto = require('crypto');
let data = 'hello world'
let newdata = crypto.createHash("sha256").update(data).digest("hex")
console.log(newdata)