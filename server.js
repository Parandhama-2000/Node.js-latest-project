// require('./eventEmiters/evmiters')
// const server = http.createServer((req,res)=>{
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//         if(req.url == '/'){
//     res.end("Hello world this is made by http servre")
//     }
//     res.end('Hello, World!\n');
// })


require('./redisFolder/redisOne')
const http = require('http');
require('dotenv').config();

const express = require('express');
const mongose = require('mongoose');
const app = express();

const users = require('./mongoDbWorks/mongowork');
const loginHistory = require('./userAuthantication/userLogin');
const images = require('./IMG/images');
const path = require('path');
const steramCheck = require('./streamsCheck/streamsWorks');
const customError = require('./cutomError/customError');
let errorHandler = require('./errorHandler/errorHandler')
require('./webSockets/websockets')
const rateLimit  = require('express-rate-limit');
const cors = require('cors')
const checkingratelimit =  rateLimit({
    windowMs:1 * 60 * 1000,
    max:20,
    message:"u reached the limits",
    handler:function (re,res,next){
        console.log("Rate limit reached — calling next()");
        next(new customError('Rate limit reached',404))
    }
})
app.use(cors())
app.use(checkingratelimit)
app.set('view engine','ejs')
app.set('views','ejsFolder')

console.log(process.env.PORT)
app.get('/',(req,res)=>{
 let filePath = path.join(__dirname, 'webSockets', 'websocket.html');
res.sendFile(filePath);
})
app.get('/students',(req,res)=>{

    const students = [
        {    id: 1,    name: "Raju",    age: 20,    course: "B.Tech"  },
        {    id: 2,    name: "Sita",    age: 19,    course: "B.Sc"  },
        {    id: 3,    name: "Mahesh",    age: 21,    course: "B.Com"  }
                     ];

    res.render('students',{students})
})
app.use(express.json())
const PORT = process.env.PORT || 4401;

mongose.connect(process.env.MongoDBURL).then(()=>{
    console.log('Mongo db connected')
}).catch((error)=>{
    console.log('Mongo Db connection failed', error)
})

app.get('/customeError/:userId',(req,res,next)=>{
let userId = req.params.userId;
if(userId != '1234'){
    next(new customError('not valid code',406))
}
})

app.use('/user',users);
app.use('/login',loginHistory);
app.use('/IMG',images);
app.use('/checkingstr',steramCheck)
app.use(errorHandler);

require('./zlibFolder/zlibfiles')
app.listen(PORT,()=>{
    console.log('server running')
})

