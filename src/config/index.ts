import dotenv from "dotenv";
dotenv.config();

export default {
  port: process.env.PORT,
  node_env: process.env.NODE_ENV,
  mongo_url: process.env.MONGO_URL,
};
