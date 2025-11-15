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

export const updateAlbum = async (id, album) => {
  const res = await axios.put(`${API_URL}${id}`, album);
  return res.data;
};

export const deleteAlbum = async (id) => {
  const res = await axios.delete(`${API_URL}${id}`);
  return res.data;
};