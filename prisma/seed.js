// Import client di prisma
import { faker } from '@faker-js/faker';
import prisma from '../libs/prismaClient.js';

  async function main(){
        console.log('Seeder Started.');
        //Clear previus data
        await prisma.category.deleteMany();
        //creazione di categorie
        // const categoriesNames = faker.person.fullName();
        const categoriesNames = ['Re', 'Eroi', 'Casate', 'Strumenti d assedio'];

        // console.log(categoriesNames);

        await prisma.category.createMany({
            data: categoriesNames.map(name => ({ name })),
        });
        const categories = await prisma.category.findMany()

        console.log(categories);
        

        //creazione di post

        const 

        
    }


main()
.catch((e)=>{
    console.log(e);
    process.exit(1);
    
}).finally(()=> prisma.$disconnect());