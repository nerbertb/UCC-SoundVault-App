import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from './config/db.js';
import albumRoutes from './routes/albumRoutes.js';
import {errorHandler} from './middleware/errorHandler.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use(helmet());


app.get('/', (req, res) => res.send('Sound Vault API Running'));
app.use('/api/albums', albumRoutes);   // Able to test on Thunder Client and able add and entry
app.use(errorHandler);


// let albums = [
//     {id:1, title:"Hybrid Theory", artist: "Linkin Park"},
//     {id:2, title:"In Between Dreams", artist: "Jack Johnson"},
// ]

// app.get("/", (req,res) => {
//     res.send('Hello Album!');
// })

// app.get("/api/albums", (req, res) => {
//     console.log(albums);
//     res.json(albums);
// })

// app.post("/api/albums", (req, res) => {
//     const newAlbum = {id: Date.now(), ...req.body} //Used date.now for unique ID
//     albums.push(newAlbum);
//     res.status(201).json(newAlbum);
// }) // Passed some data on Thunder Client and was able place one entry successfully

// app.get("/api/albums/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     const album = albums.find(a => a.id === id);
//     if (!album) {
//         return res.status(404).json({message: "Album not found"});
//     }

//     res.json(album);
// })

// app.put("/api/albums/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     albums = albums.map( (album) => (album.id === id ? {...album, ...req.body} : album));
//     res.json({message: "Album Updated"});
// })

// app.delete("/api/albums/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   albums = albums.filter(album => album.id !== id);
//   res.json({ message: "Album deleted" });
// });


app.listen(PORT, () => console.log(`Currently listening on port ${PORT}`))