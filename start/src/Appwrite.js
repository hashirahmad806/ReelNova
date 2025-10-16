
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

import { Client, Databases, Query } from 'appwrite';

const client = new Client();
client
  
    .setEndpoint('https://cloud.appwrite.io/v1') // Your Appwrite Endpoint
  .setProject(PROJECT_ID); // Your project ID
    
const databases = new Databases(client);

export const updateSearchCount = async (searchTerm ,movie) => {
  
  //1 use the databases object to get the document by its ID
  // use appwrite  sdk  to check searchTerm in database exists or not
  // if exists update the count by 1
  // if not create a new document with count 1

  try {
     
    const results = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, queries, [
      
      Query.equal('searchTerm', searchTerm),

    ]);   
    // if it does update the count by 1
    if (results.length > 0) {
      const document = results[0];
      const updatedCount = document.count + 1;
      await databases.updateDocument(DATABASE_ID, COLLECTION_ID, document.$id, {
        count: updatedCount,
      });
    }
    // if not create a new document with count 1
    else {
      await databases.createDocument(DATABASE_ID, COLLECTION_ID, {
        searchTerm: searchTerm,
        count: 1,
        movie: movie
      });
    }

    
   } catch (error) {
    
   }


  
  // console.log("Project ID:", PROJECT_ID);
  // console.log("API Key:",DATABASE_ID );
  // console.log("API Key:", COLLECTION_ID );




 }