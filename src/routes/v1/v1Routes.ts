import express from "express";
import { userGetHandler, userPostHandler } from "../../controllers/user.controller";

const v1Router = express.Router();

v1Router.get("/user", userGetHandler);
v1Router.post("/user", userPostHandler);

export default v1Router;