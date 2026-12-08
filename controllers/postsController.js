import prisma from "../libs/prismaClient.js";
import fs from "fs/promises";

const sendError = (res, status, message) => res.status(status).json({
    error: message,
    status,
});
const isStringValid = (value) => typeof value === 'string' && value.trim() !== ''


export  async function index(req, res){ const limit = req.query.limit;
   const posts = await prisma.post.findMany({
    select: {
        id: true,
        title: true,
        isPublic : true,
        image : true,
    },
    where:{
        isPublic : true,
    },
    take : limit ? Number(limit) : undefined,
    orderBy : {
        id: 'desc',
    },
   });
    // res.send('questa è la lista dei post');
    res.json(posts);
}

export  async function show(req,res){ 
    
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

}

export  async function store(req,res){
    const {title, content, isPublic, categoryId} = req.body;

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    // console.log(body);    

    //Validazione campi obbligatori
    if(!isStringValid(title) || !isStringValid(content)){
        return sendError(res, 400, 'Title and content are required');
    }
    const category =await prisma.category.findUnique({
        where : {
            id : Number(categoryId), 
        }
    });
    if(!category){
        return sendError(res, 400, 'category ID not valid')
    }

    const newPost = await prisma.post.create({
        data : {
            title,
            content,
            isPublic : isPublic === "true",
            categoryId : Number(categoryId),
            image,
        },
        
    })

    res.status(201).json(newPost);
 }

export  async function update(req,res){
    const id = Number(req.params.id);
        const {title, content, isPublic, categoryId} = req.body;
        
        const image = req.file ? `/uploads/${req.file.filename}` : undefined;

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
            const category = await prisma.category.findUnique({
                where: {
                    id: Number(categoryId)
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
                isPublic : isPublic? isPublic === "true" : undefined,
                categoryId : categoryId ? Number(categoryId) : undefined,
                image
            }
        });

        res.status(200).json(updatedPost);

 }

export  async function destroy(req,res){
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
        if(post.image){
            await fs.unlink(path.join(process.cwd(), 'public', post.image));
        }
        res.sendStatus(204);
 }


