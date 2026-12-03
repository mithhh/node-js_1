let express = require("express")
let router= express.Router()
// let app= express()
let Products = require("../models/prodect.js")
// app.use(express.json())

router.get("/:find", async(req,res)=>{
     
    let data = await Products.find({
   $or: [    {name:req.params.find},
        {tags:req.params.find},
        {category:req.params.find},
    
    
    ]}
    )

    // res.send("done")
    res.send(data)
})

module.exports= router