const config = {
    user: "sa", //default is sa
    password: "Dev@2022",
    server: "192.168.1.101", // for local machine
    database: "EcommerceTest", // name of database
    options: {
        encrypt: false 
    },
    pool: {
        max: 1000,
        min: 0,
        idleTimeoutMillis: 30000
    },
}

module.exports = config; 