let express = require("express")
// let app= express()
// let Products = require("../server")
let Products = require("../models/prodect.js")
// const router = require("./auth")
// app.use(express.json())

const router = express.Router();
router.post("/", async (req, res) => {

    let data = await Products.create(req.body)

    res.send(data)
})



module.exports = router