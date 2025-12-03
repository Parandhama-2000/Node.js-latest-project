function errorhandler(error,req,res,next){
    res.status(error.statusCode || 500).json({
        statusCode:error.statusCode,
        message:error.message
    })
}

module.exports = errorhandler;