import express from 'express'
import postsRouter from './routes/postsRouter.js'
import errorsHandler from './middlewares/errorsHandler.js';
import notFound from './middlewares/notFound.js';

const app = express();
const port = process.env.APP_PORT || 3000;

//middleware di setup
app.use(express.json());

//routes

app.get('/', (req,res)=>{
    res.send('The Crusade History');
});

app.use('/posts', postsRouter);

//import middleware

app.use(notFound);
app.use(errorsHandler);

//start server

app.listen(port, ()=>console.log(`Server started on http://localhost:${port}`));