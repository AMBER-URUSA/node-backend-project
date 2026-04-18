
const express=require('express')
const app=express();
require('./db');
const Hotel=require('./models/hotel');
app.use(express.json());
app.post('/hotels',async(req,res)=>{
    try{
        const data=req.body;
        const newHotel=new Hotel(data);
        const savedHotel=await newHotel.save();
        res.status(201).json(savedHotel);
    }
    catch(err){
        console.log(err)
       res.status(500).json({error: 'Something went wrong'});    }
});
app.listen(3000,()=>{
    console.log('Server running on port 3000');
});
