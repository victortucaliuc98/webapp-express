import express from "express";

const router = express.Router();

// BASE path / posts
/**
 * C = create
 * R = read
 * U = update
 * D = delete/destroy (perche delete è una keyword riservata)
 */
;
//index - lista dei posts (read)
router.get('/', (req, res)=>{
    
    res.send('questa è la lista dei post');
})
//SHOW - dettgli di un singolo post (read)/
router.get('/:id', (req, res)=>{
    const id = Number(req.params.id);
    
    res.send('dettaglio del post con ID ');

})
// STORE - creazione di un nuovo elemento (create)
router.post('/', (req, res)=>{
    const body = req.body;
    console.log(body);    
    res.send('Creazione del nuovo post');
})
//UPDATE - modifica di un elemento gia esistente
    router.patch('/:id', (req, res)=>{
        const id = Number(req.params.id);

        res.send(`Aggiornamento del post con id ${id}`);
    })
//DESTROY - Rimozione totale di un elemento (delete)
    router.delete('/:id', (req, res)=>{
        const id = Number(req.params.id);
        res.send(`Eliminazione del post con id ${id}`);
    })
export default router;