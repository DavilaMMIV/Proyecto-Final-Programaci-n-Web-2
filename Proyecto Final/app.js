//Se importan las dependencias para que Express, MySQL2 y Body-parser funcione
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

//Se crea la instancia del servidor de express
const app = express();

//Mildware (Nos permite leer datos de formulario HTML)
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

//Motor para que se lean los archivos ejs
app.set('view engine', 'ejs');

// Conexión MySQL
const db = mysql.createConnection({
    host: '',
    user: '',
    password: '',
    database: '',
    port: 
});

//Se pone un mensaje en consola para ver su hubo una conexion de exito o error con la base de datos
db.connect(err => {
    if (err) {
        console.error('Error en servidor ', err);
    } else {
        console.log('Conexión con éxito :)');
    }
});

// Importar rutas
const userRoutes = require('./routes/users')(db);
app.use('/', userRoutes);

// Declaracion del puerto
const port = 3008;
app.listen(port, () => {
    console.log(`Servidor: http://localhost:${port}`);
});


