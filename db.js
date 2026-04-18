const mongoose=require('mongoose');
const mongoURL='mongodb://localhost:27017/hotels'
mongoose.connect(mongoURL);
const db=mongoose.connection;//connection
db.on('connected',()=>{console.log('connected to MongoDB server');
});//event listener
db.on('error',(err)=>{console.log('MongoDB connection error:',err);});
db.on('disconnected',()=>{console.log('MongoDB disconnected');});
//export database connection
module.exports=db; 