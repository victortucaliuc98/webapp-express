// Import client di prisma
import { faker } from '@faker-js/faker';
import prisma from '../libs/prismaClient.js';

  async function main(){
        console.log('Seeder Started.');
        //Clear previus data
        //creazione di categorie
        // const categoriesNames = faker.person.fullName();
        const categoriesNames = faker.helpers.uniqueArray(faker.person.fullName,5).map((name)=>({name}));

        console.log(categoriesNames);
        

        await prisma.category.createMany({
            data : categoriesNames,
        })


        //creazione di post
    }


main()
.catch((e)=>{
    console.log(e);
    process.exit(1);
    
}).finally(()=> prisma.$disconnect());