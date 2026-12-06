import express from "express";
import { destroy, index, show, store, update } from "../controllers/postsController.js";
import upload from "../middlewares/upload.js";


const router = express.Router();

// utilities

// BASE path / posts
/**
 * C = create
 * R = read
 * U = update
 * D = delete/destroy (perche delete è una keyword riservata)
 */
;
//index - lista dei posts (read)
router.get('/',index);
//SHOW - dettgli di un singolo post (read)/
router.get('/:id', show);
// STORE - creazione di un nuovo elemento (create)
router.post('/', upload.single('image'), store);
//UPDATE - modifica di un elemento gia esistente
    router.patch('/:id', upload.single('image'), update)
//DESTROY - Rimozione totale di un elemento (delete)
    router.delete('/:id',destroy)

export default router;