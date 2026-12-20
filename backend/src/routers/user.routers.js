import { Router } from "express";
import { loginUser, registerUser ,logoutUser} from "../controllers/user.controllers.js"; //Import the registerUser and loginUser functions from the user.controllers.js file

const router = Router(); //Create a new router instance

router.route("/register").post(registerUser); //Define a POST route for user registration

router.route("/login").post(loginUser);//Define a POST route for user login

router.route("/logout").post(logoutUser); //Define a POST route for user logout


export default router; //Export the router instance to be used in other parts of the application