const sql = require('mssql');
const express = require('express')


module.exports = function (req, res) {
    console.log("🚀 ~ file: dboperation.js ~ line 4 ~ req", req.app.locals.db)

    req.app.locals.db.query('SELECT top 3 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p', function (err, recordset) {
        // req.locals.db.query('SELECT TOP 10 * FROM table_name', function (err, recordset) {
            // console.log("🚀 ~ file: dboperation.js ~ line 4 ~ res", res)
            if (err) {
            console.error(err)
            res.status(500).send('SERVER ERROR')
            return
        }
        res.status(200).json({ message: 'success' })
    })
}

// async function getProduct() {
//     try {
//         let pool = await sql.connect(config);
//         //! this for EcommerceTest
//         // let products = await pool.request().query("SELECT top 3 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p");
//         // let products = await pool.request().query("select * from product");
//         //! this for ecommerceHaris
//         let products = await pool.request().query("select * from Sheet0$");


//         return products.recordsets;
//     }
//     catch (error) {
//         console.log(error);
//     }
// }