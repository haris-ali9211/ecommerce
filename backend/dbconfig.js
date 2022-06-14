const config = {
    user :'sa',
    password :'DEV@2022',
    server:'192.168.1.101',
    database:'EcommerceTest',
    options:{
        trustedconnection: true,
        enableArithAbort : true 
        // instancename :'SQLEXPRESS'
    },
    port : 1433
}

module.exports = config; 

// ? select distinct local_net_address, local_tcp_port from sys.dm_exec_connections where local_net_address is not null 
// ! for getting port