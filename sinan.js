const express = require("express")
const app = express();
const port = 3001;

function erhand(err,req,res,next){
    res.status(500).send(err.message);
}

app.use(erhand)

app.get("/",(req,res)=>{
    res.send("hi");
});
app.get("/error", (req,res)=>{
    throw new Error("oops!");
}).listen(port,()=>{
    console.log(`http://localhost:${port}`)
});