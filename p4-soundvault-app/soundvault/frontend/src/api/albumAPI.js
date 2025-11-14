import axios from "axios";


const API_URL = "http://localhost:5000/api/albums/"

export const fetchAlbums = async () => {
    const res = await axios.get(API_URL);
    return res.data;
}

export const addAlbum = async (album) => {
    const res = await axios.post(API_URL, album)
    return res.data;
}