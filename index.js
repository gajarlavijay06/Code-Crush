const express = require('express');
const app = express();
const port = 3000;

app.use("/hello",(req,res)=>{
    res.send('Hello soffld!');
});
// the above function is known as request handler
app.use("/",(req,res) =>{
    res.send("2nd ngnellon");
});
app.listen(port, () => {
    console.log(`my first server is running on port ${port}`)
});