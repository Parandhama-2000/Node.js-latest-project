const redis = require('redis');

const client = redis.createClient({url:"redis://127.0.0.1:6379"});


client.on('error',()=>console.log('Redis error'));

 async function publishingdata(){
    await client.connect();
    let i = 1
    setInterval(() => {
       i = i + 1
        client.publish('publishing', "Publishing from redisTwo " + i )
    }, 1000);
}

module.exports = publishingdata;