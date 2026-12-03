
const mongoose = require('mongoose');
const express = require('express');

const app = express();

app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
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

"file uploaded"

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
