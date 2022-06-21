var config = require('./dbconfig');
const sql = require('mssql');

async function getProduct() {
    try {
        let pool = await sql.connect(config);
        //! this for EcommerceTest
        // let products = await pool.request().query("SELECT top 3 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p");
        // let products = await pool.request().query("select * from product");
        //! this for ecommerceHaris
        let products = await pool.request().query("select * from Sheet0$");


        return products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}

async function getSpecificOrder(orderId) {
    try {
        let pool = await sql.connect(config);
        let products = await pool.request()
            .input('input_parameter', sql.Int, orderId)
            .query("select * from product where product_id = @input_parameter");
        return products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}


async function addOrder(order) {
    
    try {
        let pool = await sql.connect(config);
        let insertProduct = await pool.request()
            // .input('Id', sql.Int, order.Id)
            .input('name', sql.VarChar, order.name)
            .input('description', sql.Text, order.description)
            .input('SKU', sql.VarChar, order.SKU)
            .input('category_id', sql.Int, order.category_id)
            .input('inventory_id', sql.Int, order.inventory_id)
            .input('price', sql.Decimal, order.price)
            .input('discount_id', sql.Int, order.discount_id)
            // .input('created_at', Math.floor(Date.now() / 1000), order.created_at)
            .input('deleted_at', sql.DateTime, order.deleted_at)
            .input('modified_at', sql.DateTime, order.modified_at)
            // .execute('product');
            .query("INSERT INTO product (name, description, SKU, category_id, inventory_id, price ,discount_id ,deleted_at, modified_at  ) VALUES (@name, @description, @SKU, @category_id, @inventory_id, @price, @discount_id, @deleted_at, @modified_at)");


        return insertProduct.recordsets;
    }
    catch (err) {
        console.log(err);
    }

}


module.exports = {
    getProduct,
    getSpecificOrder,
    addOrder
}