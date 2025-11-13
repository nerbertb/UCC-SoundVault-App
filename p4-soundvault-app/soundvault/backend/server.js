import express from "express";
import dotenv from "dotenv";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());


let albums = [
    {id:1, title:"Hybrid Theory", artist: "Linkin Park"},
    {id:2, title:"In Between Dreams", artist: "Jack Johnson"},
]


app.listen(PORT, () => console.log(`Currently listening on port ${PORT}`))