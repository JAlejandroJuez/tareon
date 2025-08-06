const express = require('express');
const connectDB = require('./config/db.js');
require('dotenv').config()
const app = express()
const PORT = process.env.PORT
app.use(express.json())

app.use('/api/health', (req, res)=> {
    res.json({
        msj:"Api is health!"
    })
})
connectDB();
app.listen(PORT, ()=> {    
    console.log(`Server running on PORT : ${PORT}`);
})
