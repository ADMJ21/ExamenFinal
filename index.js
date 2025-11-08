const express = require('express');
const path = require('path');
const vehiculoRouter = require('./Routes/vehiculo45.router');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// session + flash
app.use(
	session({
		secret: process.env.SESSION_SECRET || 'secreto_local',
		resave: false,
		saveUninitialized: false,
		cookie: { maxAge: 1000 * 60 * 60 }
	})
);
app.use(flash());

// Exponer mensajes flash y valores de formulario a las vistas
app.use((req, res, next) => {
	res.locals.success = req.flash('success') || null;
	res.locals.error = req.flash('error') || null;
	res.locals.form = req.session.form || {};
	delete req.session.form;
	next();
});

app.use('/', vehiculoRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor iniciado en http://localhost:${PORT}`));

// Probar conexión a la base de datos al inicio (no hace fallar el proceso)
// Eliminada la comprobación de MySQL — ahora se usa almacenamiento local JSON

process.on('unhandledRejection', (reason, p) => {
	console.error('Unhandled Rejection at:', p, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
	console.error('Uncaught Exception thrown:', err);
});
