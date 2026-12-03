
const mongoose = require('mongoose');
const express = require('express');

const app = express();
require("dotenv").config()
 
let db =process.env.db_u
let port = process.env.port ||3000



app.use(express.json());




mongoose.connect(db)
 
    .then(() => console.log('Connected to MongoDB!'))
    .catch((err) => console.log('MongoDB Error:', err));


const add = require('./routes/post');
const post = require('./routes/auth');
const update = require('./routes/update');
const deletee= require('./routes/delete')


app.use('/upload', add);
app.use('/get', post);
app.use('/update', update);
app.use('/delete', deletee);

//  yaa babau 

// "file uploaded"

app.listen(port, () => {
    console.log('Server running on port 3000');
});
