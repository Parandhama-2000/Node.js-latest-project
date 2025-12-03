const eventEmiters = require('events');

const emiters = new eventEmiters();

emiters.on('check',()=>{console.log('yes calling this')});
emiters.emit('check')