import express from "express";
import handlerTiktok from "./api/tiktok.js";
import { scrapperIG } from "./api/scrapper_ig.js";
import cors from "cors";

const app = express();
const port = 8081
app.use(cors())

app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.get('/test',(req,res)=>{
    res.send("ok")
})

app.post('/tiktok',(req,res)=>{
    handlerTiktok(req,res)

})

app.post('/instagram',(req,res)=>{
    scrapperIG(req,res)
  

})

app.post('/youtube',(req,res)=>{
    console.log("teste  ")

    handlerYoutube(req,res)
  

})

app.listen(port,()=>{
    console.log("\nlocalhost:"+port)
})