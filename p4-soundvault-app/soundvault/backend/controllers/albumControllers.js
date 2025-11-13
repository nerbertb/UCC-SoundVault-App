import { Album } from '../models/albumModels';

export const createAlbum = async (req, res, next) => {
  try {
    const album = await Album.create(req.body);
    res.status(201).json(album);
  } catch (error) {
    next(error);
  }
};
