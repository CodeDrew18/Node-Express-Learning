const express = require('express');
const app = express();
const connectDB = require('./config/db');

const userRoute = require('./routes/userRoutes');


app.set('view engine', 'ejs');

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', userRoute);

app.listen(3000, () => { });
