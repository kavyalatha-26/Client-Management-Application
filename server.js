const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

/* MySQL Connection */

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'client_management'
});

db.connect((err) => {
    if (err) {
        console.log('Database Connection Failed');
    } else {
        console.log('Database Connected');
    }
});

/* Insert Client */

app.post('/clients', (req, res) => {

    const data = req.body;

    const sql = `
        INSERT INTO clients(name,email,address,password)
        VALUES(?,?,?,?)
    `;
        console.log(data);

    db.query(
    sql,
    [data.name, data.email, data.address, data.password],
    (err, result) => {

        if (err) {

            console.log(err);

            res.status(500).json({
                error: err
            });

        } else {

            console.log("Inserted Successfully");

            res.status(200).json({
                message: 'Client Added Successfully'
            });

        }
    }
);
});

/* Insert Meeting */

app.post('/meetings', (req, res) => {
    const data = req.body;
     console.log(req.body);

    const formattedDate =
  data.startTime.replace('T', ' ') + ':00';
    console.log(formattedDate);

    const sql = `
        INSERT INTO meetings(topic,participants,start_time)
        VALUES(?,?,?)
    `;
    db.query(
        sql,
        [data.topic, data.participants, formattedDate],
        (err, result) => {

            if (err) {

                console.log(err);

                res.status(500).json({
                    error: err
                });

            } else {

                console.log("Meeting Added");

                res.status(200).json({
                    message: 'Meeting Added Successfully'
                });

            }
        }
    );
});

/* Start Server */

app.listen(3000, () => {
    console.log('Server running on port 3000');
});