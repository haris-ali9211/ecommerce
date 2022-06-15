var config = require('./dbconfig');
const sql = require('mssql');

async function getProduct() {
    try {
        let pool = await sql.connect(config);
        // let products = await pool.request().query("SELECT top 30000 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p");
        let products = await pool.request().query("select * from product");
        return products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}

async function getProduct() {
    try {
        let pool = await sql.connect(config);
        // let products = await pool.request().query("SELECT top 30000 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p");
        let products = await pool.request().query("select * from product");
        return products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}

module.exports = {
    getProduct
}