import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use(helmet());


let albums = [
    {id:1, title:"Hybrid Theory", artist: "Linkin Park"},
    {id:2, title:"In Between Dreams", artist: "Jack Johnson"},
]

app.get("/", (req,res) => {
    res.send('Hello Album!');
})

app.get("/api/albums", (req, res) => {
    console.log(albums);
    res.json(albums);
})


app.listen(PORT, () => console.log(`Currently listening on port ${PORT}`))