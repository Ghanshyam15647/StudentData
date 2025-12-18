

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './Routes/Auth.js';
import './Config/db.js';



const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect('mongodb://127.0.0.1:27017/authdb')
.then(()=>console.log('MongoDB Connected'))
.catch(err=>console.log(err));


app.use('/api/auth', authRoutes);


app.listen(5000, ()=>
    console.log('Server running on 5000'));

export default app;
