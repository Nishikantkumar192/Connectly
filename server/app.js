const express=require("express");
const dotenv=require("dotenv")
const path=require("path")
dotenv.config({path:path.resolve("./server/.env")})
const app=express();
const PORT=8080;
const {createServer}=require('http')
const server=createServer(app)
const mongoose=require("mongoose")
const dbUrl=process.env.MONGODB_URL;
mongoose.connect(dbUrl)
.then(()=>console.log("Connected Successfully!"))
// const {Server}=require("socket.io")
const allowedOrigin=["http://localhost:5173"]
// const io=new Server(server,{
//     connectionStateRecovery:{},
//     cors:{
//         origin:allowedOrigin,
//         credentials:true,
//         methods:["GET","POST"]
//     }
// })

const cors=require("cors")

app.use(cors({origin:allowedOrigin,credentials:true}))
app.get("/",(req,res)=>{
    res.send("Hello world")
})

// io.on('connection', (socket) => {
//   console.log('a user connected');
//   socket.on("message",(msg)=>{
//     io.emit("receive_message",msg);
//   })
//   socket.on('disconnect',(socket)=>{
//     console.log('user disconnected')
//   })
// });

server.listen(PORT,()=>{
    console.log(`app is listening through port:${PORT}`)
})