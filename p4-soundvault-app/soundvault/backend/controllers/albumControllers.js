import { Album } from '../models/albumModel';

export const createAlbum = async (req, res, next) => {
  try {
    const album = await Album.create(req.body);
    res.status(201).json(album);
  } catch (error) {
    next(error);
  }
};


export const getAlbums = async (req, res, next) => {
  try {
    const filter = {is_deleted: false};
    if (req.query.genre) filter.genre = req.query.genre;
    if (req.query.rating) filter.rating = req.query.rating;

    const albums = await Album.find(filter);
    res.json(albums);
  } catch (error) {
    next(error);
  }
};

export const getAlbumById = async (req, res, next) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album || album.is_deleted)
      return res.status(404).json({ message: "Album not found" });
    res.json(album);
  } catch (error) {
    next(error);
  }
};