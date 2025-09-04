const { connection } = require('../configs/dataBase.js');

const mostrarSocios = (req, res) => {
    connection.query('SELECT * FROM socios', (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener los socios' });
        }
        res.json(results);
    });
}

module.exports = { mostrarSocios };
