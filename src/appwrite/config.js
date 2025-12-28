import{Client, ID, Databases,Storage, Query}from "appwrite"
import conf from "../conf/conf"


export class Service{
    
    client=new Client();
    databases;
    bucket;

    constructor(){

        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.projectId);
        
        this.databases=new Databases(this.client);
        this.bucket=new Storage(this.client);
    }

    async createPost({Title, slug, content, featuredImage, status, userId}){
       try{
        return await this.databases.createDocument(
            conf.databaseid,
            conf.collectionid,
            slug,
            {
                Title,
                content,
                featuredImage,
                status,
                userId

            }
        )

       }catch(Error){
        console.log(Error);
       }
    }

    async updatePost({Title, slug, content, featuredImage, status}){
            try{
                return await this.databases.updateDocument(
                    conf.databaseid,
                    conf.collectionid,
                    slug,
                    {   
                        Title,
                        content,
                        featuredImage,
                        status,
                    })
            }catch(err){
                throw err;
            }
    }

    async deletePost({slug}){
        try{
            await this.databases.deleteDocument(
                conf.databaseid,
                conf.collectionid,
                slug,
            )
            return true;

        }catch(Error){
            console.log(Error);
            return false;
        }
    }

    async getPost({slug}){
        try{
            return await this.databases.getDocument(   
                conf.databaseid,             
                conf.collectionid,
                slug,
            )

        }catch(Error){
            console.log(Error);
        }
    }

    async getPosts(queries=[Query.equal("status", "active")]){
        try{
            return await this.databases.listDocuments(
            conf.databaseid,
            conf.collectionid,
            queries,
            )
        }catch(Error){
            console.log(Error);
            return false;
        }
    }
    //File Related Services

    async uploadFile(file){
        try{
            return await this.bucket.createFile(
                conf.bucketid,
                ID.unique(),
                file,
            )


        }catch(Error){
            console.log(Error);
            return false;
        }
    }

    async deleteFile(fileId){
        try{
            await this.bucket.deleteFile(
                conf.bucketid,
                fileId,
            )
            return true;

        }catch(error){
            console.log(error);
            return false;
        }
    }

    getFilePreview(fileId){
        try{
            return this.bucket.getFilePreview(
                conf.bucketid,
                fileId,
            )
        }catch(error){
            console.log(error);
            return false;
        }
    }

}


const service=new Service
export default service