let express= require('express')
let router= express.Router()
let Products= require("../models/prodect")

router.delete("/:id",async(req,res)=>{

    try{
   let data= req.params.id

   let result = await Products.findByIdAndDelete(data)
     
   res.send(result)
    }
    catch(err){
        console.log(err)
         res.status(500).send(err.message);
    }  

})
module.exports = router;