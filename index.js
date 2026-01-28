const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const multer = require('multer');

// create app using express
const app = express(); // app is an object with methods and properties to do things with express.

app.use(cors()); // to allow cross origin requests
app.use(express.json()); // to parse json data in post request
app.use(express.urlencoded({extended:true})); // to parse form data in post request 
const upload = multer(); // no file storage, just parse form-data

PORT = process.env.PORT || 8085;
if(process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}

// create connection to database
const db = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER ,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
});
// check connection
db.connect((err) => {
    if(err){
        throw err
    }
    console.log('Connected to mysql database');
});


// CRUD OPERATION

app.get('/getUserList', function(req, res) {
    let sql = 'SELECT * FROM users';
    db.query(sql, function(err, result) {
        if(err){
            res.json({ msg : err});
        }else{
            res.json({msg:result});
        }
    });
});

app.post('/saveUser', upload.none(), function(req, res) {
    // const { name, email } = req.body;

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and Email are required" });
    }

    const sql = "INSERT INTO users SET ?";
    const userData = { name, email };

    db.query(sql, userData, (err, result) => {
        if (err) return res.status(500).json({ error: err });

        res.json({
            message: "User added successfully using form-data or JSON",
            insertedId: result.insertId
        });
    });
});


// create route
app.get('/', function(req, res) {
    console.log('Hello World');
    res.send('<p>Hello World</p>');
});

// how to create server using express
app.listen(PORT, function(){
    console.log(`Server is running on port ${PORT}`);

})