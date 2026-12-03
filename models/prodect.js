const mongoose = require('mongoose');

const BlogPost = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    stock: Number,
    ratings: Number,
    tags: [String]
});

const Products = mongoose.model('products', BlogPost);

module.exports = Products;