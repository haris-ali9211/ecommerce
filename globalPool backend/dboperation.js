const sql = require('mssql');
const router = require("express").Router()



router.get("/get", (req, res) => {
    req.app.locals.db.query(`SELECT top 3 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p`, function (err, recordset) {
        if (err) {
            console.error(err)
            res.status(500).send('SERVER ERROR')
            return
        }
        res.status(200).json(recordset.recordset)
    })
})


router.get("/getSpecificProduct/:id", (req, res) => {
    console.log("🚀 ~ file: dboperation.js ~ line 19 ~ router.get ~ req", req)
    req.app.locals.db.query(`select * from product where product_id = ${req.params.id}`, function (err, recordset) {
        if (err) {
            console.error(err)
            res.status(500).send('SERVER ERROR')
            return
        }
        res.status(200).json(recordset.recordset)
    })
})



router.get("/suggest/:prod", (req, res) => {
    req.app.locals.db.query(`select top(15) * from product WHERE name LIKE '%${req.params.prod}%'`, function(err, recordset) {
        if (err) {
            console.error(err)
            res.status(500).send('SERVER ERROR')
            return
        }
        res.status(200).json(recordset.recordset)
    })
})

// module.exports = function getProduct(req, res) {
//     req.app.locals.db.query('SELECT top 3 p.category_id,p.created_at,p.deleted_at,p.description,p.discount_id,p.inventory_id,p.modified_at,p.name,p.price FROM product as p', function (err, recordset) {
//         // req.locals.db.query('SELECT TOP 10 * FROM table_name', function (err, recordset) {
//         // console.log("🚀 ~ file: dboperation.js ~ line 4 ~ res", res)
//         if (err) {
//             console.error(err)
//             res.status(500).send('SERVER ERROR')
//             return
//         }
//         res.status(200).json({ message: 'success' })
//     })
// }

module.exports = router