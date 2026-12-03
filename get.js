let express = require("express")
let app= express()
let Products = require("./server")
// app.use(express.json())

 let router= express.Router()
router.get("/:find", async(req,res)=>{
     

   try{ 
    let data = await Products.find({
   $or: [    {name:req.params.find},
        {tags:req.params.find},
        {category:req.params.find},
    
    
    ]}
    )
    res.send("done")
    res.send(data)
}
catch(err){
   
     consoel.log(err)
}  
})


// app.post("/add", async (req, res) => {

//     let data = await Products.create(req.body)

//     res.send(data)
// })


// app.put("/update/:name",async(req,res)=>{

//      let data = await Products.updateMany({name:req.params.name},{$set:req.body})
       
//        res.send(data)
    


// })


module.exports= router
app.listen(3500)