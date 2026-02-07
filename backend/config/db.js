const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'dede1998', // mets ton mot de passe MySQL si tu en as
    database: 'ecommerce_saas'
});

module.exports = db.promise();