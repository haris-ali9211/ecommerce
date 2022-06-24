const express = require('express')
const sql = require('mssql')
var config = require('./dbconfig');

//instantiate a connection pool
const appPool = new sql.ConnectionPool(config)
//require route handlers and use the same connection pool everywhere
const sqlRoutes = require('./dboperation')
const app = express()
app.use('/path', sqlRoutes)

//connect the pool and start the web server when done
appPool.connect().then(function (pool) {
    app.locals.db = pool;
    // console.log("🚀 ~ file: index.js ~ line 15 ~ pool", app.locals)
    const server = app.listen(3000, function () {
        const host = server.address().address
        const port = server.address().port
        console.log('Example app listening at http://%s:%s', host, port)
    })
}).catch(function (err) {
    console.error('Error creating connection pool', err)
});