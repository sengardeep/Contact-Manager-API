const express = require('express');
const dotenv = require('dotenv');
const router = require('./routes/contactRoutes');
const errorHandler = require('./middleware/errorHandler');
const connectDb = require('./config/db');
const userRouter = require('./routes/userRoutes');
dotenv.config();
const port=process.env.PORT || 3000;
const app=express();

connectDb();
app.use(express.json());
app.use("/api/contacts",router)
app.use("/api/users",userRouter)
app.use(errorHandler);

app.listen(port,()=>{
    console.log("Server is running on port "+port);
})