const mysql = require('mysql2');

const db = mysql.createConnection({
    host: '35.193.42.3',
    user: 'root',
    password: '123456',
    database: 'notes_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

module.exports = db;