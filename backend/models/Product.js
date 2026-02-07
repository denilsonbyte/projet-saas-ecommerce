const db = require('../config/db');

module.exports = {

    create: async (tenant_id,name,description,price,stock)=>{
        await db.query(
            'INSERT INTO products(tenant_id,name,description,price,stock) VALUES (?,?,?,?,?)',
            [tenant_id,name,description,price,stock]
        );
    },

    getAll: async ()=>{
        const [rows] = await db.query('SELECT * FROM products');
        return rows;
    }

};