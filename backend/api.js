var Db  = require('./dboperation');
var product = require('./product');

Db.getProduct().then(result=>{
    console.log(result)
})

