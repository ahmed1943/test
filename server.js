const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmtet = require('helmet');
const rateLimit = require('express-rate-limit');



dotenv.config();
const app = express();


app.use(cors());
app.use(helmtet());
  
app.use(rateLimit({
    windowMs:15*60*1000,
    max:10,
    message:"Too many requests from this IP, please try again after 15 minutes"

}))






app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})