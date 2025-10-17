
import express from "express";
import dotenv from"dotenv"
import cors from "cors";
dotenv.config();
const app = express();

const PORT =  process.env.PORT

app.use(express.json())
app.use(cors({origin:`${process.env.FRONTEND_URL}`}))


app.get("/api/message",(req,res)=>{
res.json({message:"Hello from Backend"});
})

app.listen(PORT,()=>{
    console.log(`Backend  is running at http://localhost:${PORT}`)
})