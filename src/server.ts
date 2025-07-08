import express from "express";
import cors from "cors";
import   mongoose from "mongoose";
import config from "./config";
import router from "./modules/router/allRoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use(router)
app.get("/", (req, res) => {
  res.send({ success: true, Message: "Welcome to Library Management System" });
});

app.listen(config.port, () => {
     console.log(`Server running on port ${config.port}`);
});

async function server (){
    try {
        await mongoose.connect(config.mongo_url as string)
         console.log("😎 Database is connected successfully");
    } catch (error) {
 console.log(`😥 There is some problem:`, error);
    }
}
server();