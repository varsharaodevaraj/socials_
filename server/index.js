import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import router from './routes/user.routes.js';

dotenv.config()

const app = express();
const PORT = 8000;

// Connect to MongoDB:
connectDB();

// Middleware:
app.use(express.json());
app.use('/api/auth',router);

// Basic Route:
app.get('/',(req,res)=>{
    res.send("hey hi")
})

app.listen(PORT,()=>{
    console.log("Server is running")
})