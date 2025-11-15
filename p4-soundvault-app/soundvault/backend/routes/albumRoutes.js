import express from 'express';
import {
    createAlbum,
    getAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
} from '../controllers/albumControllers';

const router = express.Router();

router.post('/', createAlbum);
router.get('/', getAlbums);
router.get('/:id', getAlbumById);
router.post('/:id', updateAlbum);
router.delete('/:id', deleteAlbum);

export default router