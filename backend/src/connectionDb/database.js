import mongoose from "mongoose";
import config from "../config/index.js";

const connectionToDb = async () => {

    try{

        await mongoose.connect(config.CONNECTION)

        console.log("Connection Successfully Connect Database ")


        
    }catch(error){

        console.log("Connection Problem ")
        process.exit(1)

    }


}

export default connectionToDb;