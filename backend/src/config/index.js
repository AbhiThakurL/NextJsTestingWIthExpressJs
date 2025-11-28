import dotenv from "dotenv";

dotenv.config()

const config = {
    PORT:process.env.PORT || 7300,
    CONNECTION:process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/testing"
  
}



export default config;