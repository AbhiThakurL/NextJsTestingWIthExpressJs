import express from "express";

/**Custom module */
import config from "./src/config/index.js";
import AuthRoutes from "./src/routes/authRoutes.js";
import connectionToDb from "./src/connectionDb/database.js";


const app = express()

/** Middleware  */
app.use(express.json());
app.use("/api/v1",AuthRoutes);


const startServer = async () =>{

    try{

    await connectionToDb()
    app.listen(config.PORT, async () => {
    console.log(`Server running http://localhost:${config.PORT}`)

})


    }catch(error){

        console.log("Server Problems ",error)
    }



}
startServer()