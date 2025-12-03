const rateLimit  = require('express-rate-limit');
function rateLimit(){
     rateLimit({
    windowMs:1 * 60 * 1000,
    max:2,
    message:"Rate limit reached",
    standardHeaders:true,

       handler: (req, res, next) => {
        console.log("Rate limit reached — calling next()");
        next();   // 👉 allow next middleware / route
    }
}
)
}

module.exports = rateLimit;