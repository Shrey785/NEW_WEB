import express from "express";

const app = express(); //Create an express application

app.use(express.json()); //Middleware to parse incoming JSON requests
//routes import
import userRoutes from './routers/user.routers.js'; //Import the user routes from the user.routers.js file

//routes declaration
app.use("/api/v1/users", userRoutes); //Use the user routes for any requests to /api/v1/users

//example route http://localhost:4000/api/v1/users/register
export default app;