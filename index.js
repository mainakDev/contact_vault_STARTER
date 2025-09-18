const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv').config();
// const contactRoutes = require('./routes/contactRoutes');

const app = express()
app.use(bodyParser.json);

const PORT = process.env.PORT || 3000;

// app.use('/contacts', contactRoutes);

//handling errors
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
        error: {
            message: err.message || 'Internal server error',
        },   
    })
});

app.listen(PORT, () => {
    console.log(`Server started at PORT ${PORT}`);
});