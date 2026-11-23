// Import client di prisma
import { faker } from '@faker-js/faker';
import prisma from '../libs/prismaClient.js';

  async function main(){
        console.log('Seeder Started.');
        //Clear previus data
        await prisma.post.deleteMany();
        await prisma.category.deleteMany();
        //creazione di categorie
        // const categoriesNames = faker.person.fullName();
        const categoriesNames = ['Re', 'Eroi', 'Casate', 'Strumenti d assedio'];

        // console.log(categoriesNames);

        await prisma.category.createMany({
            data: categoriesNames.map(name => ({ name })),
        });
        const categories = await prisma.category.findMany()

        // console.log(categories);
        

        //creazione di post

        const posts = [];
        for (let index = 0; index < 10; index++) {
           posts.push({
            title : faker.lorem.sentence({min: 3, max : 5}),
            content : faker.lorem.paragraphs({min: 3, max: 8}),
            isPublic : faker.datatype.boolean(),
            categoryId : faker.helpers.arrayElement(categories).id

           });
            
        }

        //insert
        await prisma.post.createMany({
            data: posts
        });
        
    }


main()
.catch((e)=>{
    console.log(e);
    process.exit(1);
    
}).finally(()=> prisma.$disconnect());