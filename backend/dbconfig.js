const config = {
    user :'sa',
    password :'Dev@2022',
    server:'192.168.1.101',
    database:'ecommerceHaris',
    options:{
        trustedconnection: true,
        enableArithAbort : true, 
        trustServerCertificate: true
        // instancename :'SQLEXPRESS'
    },
    port : 1433
}

module.exports = config; 