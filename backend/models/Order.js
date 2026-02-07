const db = require('../config/db');

module.exports = {

    createOrder: async (user_id,total)=>{
        const [result] = await db.query(
            'INSERT INTO orders(user_id,total) VALUES (?,?)',
            [user_id,total]
        );
        return result.insertId;
    },

    addItem: async (order_id,product_id,quantity)=>{
        await db.query(
            'INSERT INTO order_items(order_id,product_id,quantity) VALUES (?,?,?)',
            [order_id,product_id,quantity]
        );
    }

};