const connectToMongo = require('./db');
const express = require('express');

const app = express();
const port = process.env.PORT || 3000;
connectToMongo();

app.get('/',(req,res)=>{
    res.send("Hello World");
})
app.listen(port,()=>{
    console.log(`Server is running on port at http://localhost:${port}`);
})