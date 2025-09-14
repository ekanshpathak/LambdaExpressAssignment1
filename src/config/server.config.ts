import dotenv from "dotenv";

type ServerConfig = {
    PORT: string,
    API_VERSION: string,
    NODE_ENV: string
}

function loadConfig(){
    dotenv.config()
    console.log("Server Config loaded");
}

loadConfig();

export const config: ServerConfig = {
    PORT: process.env.PORT || "3000",
    API_VERSION: process.env.API_VERSION || "v1",
    NODE_ENV: process.env.NODE_ENV || "v8"
}