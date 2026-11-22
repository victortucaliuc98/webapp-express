import express from 'express'
import postsRouter from './routes/postRouter.js'

const app = express();
const port = process.env.APP_PORT || 3000;

//middleware di setup
app.use(express.json());

//routes

app.get('/', (req,res)=>{
    res.send('The Crusade History');
});

//start server

app.listen(port, ()=>console.log(`Server started on http://localhost:${port}`));