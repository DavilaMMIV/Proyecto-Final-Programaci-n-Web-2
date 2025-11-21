//Se cargan las librerias de Express
const express = require('express');
const router = express.Router();

//Funcino para enviar archivos a la base de datos
module.exports = (db) => {

    //Se define el usuario y contraseña para el inicio de sesion
    const USER = "admin";
    const PASS = "1234";
    let logged = false;

    // Se declara una ruta get, busca el archivo login.ejs y lo muestra en el navegador 
    router.get('/login', (req, res) => {
        res.render('login');
    });

    router.post('/login', (req, res) => {
        const { usuario, password } = req.body;

        //Compara que las credenciles coincidian con los valores definidos y si coinciden los manda al inicio
        if (usuario === USER && password === PASS) {
            logged = true;  
            return res.redirect('/');
        }

        res.send("Usuario o contraseña incorrectos");
    });

    // RUTA PRINCIPAL
    router.get('/', (req, res) => {

        if (!logged) return res.redirect('/login');

        //Consulta todos los ususarios en la base de datos
        const consulta = 'SELECT * FROM users';

        //Si la consulta falla manda un mensaje y si no los muestra en la pagina
        db.query(consulta, (err, results) => {
            if (err) {
                console.error('Error al recuperar datos', err);
                res.send('Error al recuperar datos');
            } else {
                res.render('index', { users: results });
            }
        });
    });


    // AGREGAR
    router.post('/add', (req, res) => {
        //Se reciben los datos enviados por el formulario
        const { name, email } = req.body;

        //Consulata en la base de datos 
        const consulta = 'INSERT INTO users (name, email) VALUES (?, ?)';

        //Empieza la consulta  y lo mismo que arriba 
        db.query(consulta, [name, email], (err) => {
            if (err) {
                console.error('Error al agregar usuario', err);
                res.send('Error al agregar usuario');
            } else {
                res.redirect('/');
            }
        });
    });

    // Para editar el usuario 
    router.get('/edit/:id', (req, res) => {

        //Consulta el id desde la URL
        const { id } = req.params;

        //Prepara la consulta hacia la base de datos 
        const consultaId = 'SELECT * FROM users WHERE id = ?';

        db.query(consultaId, [id], (err, results) => {
            if (err) {
                //Si la consulta falla muestra el mensaje 
                console.error('Error en la petición', err);
                res.send('Error');
            } else if (results.length === 0) {
                //Verifica que el usuario no exista
                res.send('Usuario no encontrado');
            } else {
                //Se renderiza la pagina con los datos del usuario
                res.render('edit', { user: results[0] });
            }
        });
    });

    // ACTUALIZAR
    router.post('/update/:id', (req, res) => {
        const { id } = req.params;
        //Obtiene los datos nuevos envidos por el formulario
        const { name, email } = req.body;

        //Consulta en la base de datos
        const consultaUpdate =
            'UPDATE users SET name = ?, email = ? WHERE id = ?';

        db.query(consultaUpdate, [name, email, id], (err) => {
            if (err) {
                //Si hubo un error muestra el mensaje 
                console.error('Error al actualizar', err);
                res.send('Error');
            } else {
                //Si todo salio bien se redirige a la pagina principal
                res.redirect('/');
            }
        });
    });

    // ELIMINAR
    router.get('/delete/:id', (req, res) => {
        const { id } = req.params;
        //Prepara la consulara 
        const consultaElimina = 'DELETE FROM users WHERE id = ?';

        db.query(consultaElimina, [id], (err) => {
            if (err) {
                //Si hubo un error 
                console.error('Error al eliminar', err);
                res.send('Error');
            } else {
                //Redirige a la pagina principal
                res.redirect('/');
            }
        });
    });

    // Cundo el ususrio cierra sesion llogged lo cambia a false redirigiendo a login 
    router.get('/logout', (req, res) => {
        logged = false;
        res.redirect('/login');
    });

    return router;
};
