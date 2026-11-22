// Import client di prisma
import prisma from '../libs/prismaClient.js';

  async function main(){
        console.log('Seeder Started.');
        //Clear previus data
        //creazione di categorie
        //creazione di post
    }


main()
.catch((e)=>{
    console.log(e);
    process.exit(1);
    
}).finally(()=> prisma.$disconnect());