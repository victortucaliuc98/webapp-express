import express from "express";
import prisma from '../libs/prismaClient.js'

const router = express.Router();

// utilities
const sendError = (res, status, message) => res.status(status).json({
    error: message,
    status,
});
const isStringValid = (value) => typeof value === 'string' && value.trim() !== ''

// BASE path / posts
/**
 * C = create
 * R = read
 * U = update
 * D = delete/destroy (perche delete è una keyword riservata)
 */
;
//index - lista dei posts (read)
router.get('/', async (req, res)=> {
    const limit = req.query.limit;
   const posts = await prisma.post.findMany({
    select: {
        id: true,
        title: true,
        isPublic : true,
    },
    where:{
        isPublic : true,
    },
    take : limit ? Number(limit) : undefined,
   })
    // res.send('questa è la lista dei post');
    res.json(posts);
})
//SHOW - dettgli di un singolo post (read)/
router.get('/:id', async (req, res)=>{

    //validazione formato numerico intero
    const id = Number(req.params.id); 
    if(!Number.isInteger(id)){
        
        return sendError(res, 400, 'invalid ID');
    }

    const post = await prisma.post.findUnique({
        where: {
            id,
        },
        include : {
            category : true
        },
        omit : {
            categoryId : true
        },

    });
    //validazione esistenza post
    if(!post){
        return sendError (res, 404, 'The Post ID is not available');
    }

    res.json(post);

})
// STORE - creazione di un nuovo elemento (create)
router.post('/', async (req, res)=>{
    const {title, content, isPublic, categoryId} = req.body;

    // console.log(body);    

    //Validazione campi obbligatori
    if(!isStringValid(title) || !isStringValid(content)){
        return sendError(res, 400, 'Title and content are required');
    }
    const category =await prisma.category.findUnique({
        where : {
            id : categoryId,
        }
    });
    if(!category){
        return sendError(res, 400, 'category ID not valid')
    }

    const newPost = await prisma.post.create({
        data : {
            title,
            content,
            isPublic,
            categoryId
        },
        
    })

    res.status(201).json(newPost);
})
//UPDATE - modifica di un elemento gia esistente
    router.patch('/:id', async (req, res)=>{
        const id = Number(req.params.id);
        const {title, content, isPublic, categoryId} = req.body;
        
        if(!Number.isInteger(id)){
            return sendError(res, 400, 'Invalid post ID')
        }

        const post = await prisma.post.findUnique({
            where: {
                id,
            }
        });

        if(!post){
            return sendError(res, 404, 'POST ID not found')
        }

        if (categoryId !== undefined) {
            if (!Number.isInteger(categoryId)) {
                return sendError(res, 400, 'Invalid category ID');
            }
            const category = await prisma.category.findUnique({
                where: {
                    id: categoryId,
                }
            });
            if (!category) {
                return sendError(res, 400, 'Category ID not valid');
            }
        }

        const updatedPost = await prisma.post.update({
            where: {
                id
            },
            data: {
                title,
                content,
                isPublic,
                categoryId
            }
        });

        res.status(200).json(updatedPost);
        
    })
//DESTROY - Rimozione totale di un elemento (delete)
    router.delete('/:id', async (req, res)=>{
        const id = Number(req.params.id);

        if(!Number.isInteger(id)){
            return sendError(res, 400, 'Invalid post ID')
        }


      const post =  await prisma.post.findUnique({
        where : {
            id,
        }
       })
       if(!post){
        return sendError(res,404,'POST ID not found')
       }
        await prisma.post.delete({
            where : {
                id
            }
        })

        res.sendStatus(204);
    })
export default router;