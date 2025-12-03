const redis = require('redis');
const publishingdata = require('./redisTwo');

const client = redis.createClient({url: "redis://127.0.0.1:6379"});

client.connect();
async function creating(){
client.on("error", (err) => console.log("Redis Error:", err));
await client.set('username','parandhama')
 const username = await client.get('username');
 
 await client.mSet({'name':'parandhama','age':'26'})
 const getAll = await client.mGet('name','age');
 console.log(getAll)

console.log(username);
await publishingdata();
let valuew = client.subscribe('publishing',(event)=>{
    // console.log("Received data:",event);
})
console.log(valuew)
}

creating();