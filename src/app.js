const express = require("express");
const app = express();

app.use("/test", (req, res)=>{
    res.send("Namaste from Server test");
})
app.use("/", (req, res)=>{
    res.send("Namaste from Server");
})
app.use("", (req, res)=>{
    res.send("Namaste Neha from Server ");
})
app.listen(3000,()=>{
console.log("hello");
});
