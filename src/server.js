const express = require('express');
const path = require('path');
const config = require('./config');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  next();
});

app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/files', require('./routes/files'));
app.use('/admin', require('./routes/admin'));
app.use('/', require('./routes/misc'));

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});

app.listen(config.port, '0.0.0.0', () => console.log('listening on ' + config.port));
