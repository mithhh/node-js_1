 let express = require("express")
 
 let Products = require("../models/prodect.js")
 const router = express.Router();

//  router.put("/:name",async(req,res)=>{

//      let data = await Products.updateMany({name:req.params.name},{$set:req.body})
       
//        res.send(data)
//  })
 
 router.put("/:id",async(req,res)=>{
       
      try{
         let data = req.params.id
         let updte =req.body
         let result =await  Products.findByIdAndUpdate(data,updte)
           
           res.send(result)
      }

      catch(err){
        console.log(err)
      }
 })

 module.exports= router