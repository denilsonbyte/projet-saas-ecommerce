const db = require('../config/db');

module.exports = {

    createPayment: async (order_id,method)=>{
        await db.query(
            'INSERT INTO payments(order_id,method,status) VALUES (?,?,?)',
            [order_id,method,'completed']
        );
    }

};