const express=require("express");
const cors=require("cors");
const app=express();
app.use(express.json());
app.use(cors());

app.get("/SI",(req,res)=>{
    const principal=parseInt(req.query.principal);
    const rate=parseInt(req.query.rate);
    const time=parseInt(req.query.time);
    const simpleInterest=(principal*rate*time)/100;
    res.send({
        simpleInterest:simpleInterest
    })
});
app.listen(3000);