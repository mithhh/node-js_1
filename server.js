
const mongoose = require('mongoose');
const express = require('express');

const app = express();
require("dotenv").config()
 
let db =process.env.db_u

app.use(express.json());

//    let db= 'mongodb+srv://mithilbhatia35_db_user:mithilmongo@cluster0.xiprnjv.mongodb.net/'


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

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
