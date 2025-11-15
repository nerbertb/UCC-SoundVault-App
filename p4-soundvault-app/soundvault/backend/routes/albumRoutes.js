import express from 'express';
import { Router } from 'express';

import {
    createAlbum,
    getAlbums,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
} from '../controllers/albumControllers.js';

const router =  express.Router();

router.post('/', createAlbum);
router.get('/', getAlbums);
router.get('/:id', getAlbumById);
router.post('/:id', updateAlbum);
router.delete('/:id', deleteAlbum);

export default router