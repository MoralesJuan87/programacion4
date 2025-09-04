const express = require('express');
const mysql = require('mysql2');
const socios = require('./routers/socios.js');

const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

app.use('/', socios);


app.get('/', (req,res) => {
    res.send('API de socios');
});

app.listen(8000, () =>{
    console.log('Servidor corriendo en el puerto 8000')
});