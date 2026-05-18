const express=require('express');
const dotenv=require('dotenv');
dotenv.config();
const connectDB=require('./config/db.js');

connectDB();
const app=express();
const productRoutes=require('./routes/productRoutes');  
app.use(express.json());
app.use('/products',productRoutes);
app.listen(5000,()=>{
    console.log('Server is running on port 5000');
})  