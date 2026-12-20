import { User } from "../models/user.models.js"; // Import the User model from the user.models.js file

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body; // Destructure the username, password, and email from the request body

        if(!username || !password || !email) { // Check if any of the required fields are missing
            return res.status(400).json({ message: "All fields are important!!!" }); // Return a 400 Bad Request response if any field is missing
        }

        //check if the user already exists in the database
        const existingUser = await User.findOne({ email: email.toLowerCase() }); // Check if a user with the same email already exists in the database
        if (existingUser) { // If a user with the same email already exists
            return res.status(400).json({ message: "User already exists" }); // Return a 400 Bad Request response if the user already exists
        }
        //dont use cap U because then you using the entire User model and not the instance of the user model.
        const user = await User.create(
            {username,
            password, 
            email: email.toLowerCase(), 
            loggedIn: false}); // Create a new user in the database with the provided username, password, and email

        res.status(201).json({          // Return a 201 Created response with a success message and the created user object
           message: "User registered successfully" ,
           user: { id:user._id ,email: user.email, username: user.username } }); // Return the user's ID, email, and username in the response
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message }); // Return a 500 Internal Server Error response if there is an error during user registration
    }
};

const loginUser = async (req, res) => {
    try {

        //checking if user already exists in the database
        const { email, password } = req.body; // Destructure the email and password from the request body
        const user = await User.findOne({ 
            email: email.toLowerCase()
         }); // Find a user in the database with the provided email

         if (!user) { return res.status(404).json({            // If no user is found with the provided email 
                message: "User not found" 
            }); // Return a 404 Not Found response if the user does not exist
        }
        

        //compare the password with the hashed password stored in the database
        const isMatch = await user.comparePassword(password); // Compare the provided password with the hashed password stored in the database
        if (!isMatch) return res.status(400).json({
             message: "Invalid credentials" 
            }); // Return a 400 Unauthorized response if the password does not match

            res.status(200).json({
                message: "Login successful",
                user: { 
                    id:user._id ,
                    email: user.email, 
                    username: user.username 
                }
            })
    } catch (error) {
        res.status(500).json({ 
            message: "Internal server error"
         }); // Return a 500 Internal Server Error response if there is an error during user login
    }
};
const logoutUser = async (req, res) => {
    try {
        const { email } = req.body; // Destructure the email from the request body
        const user = await User.findOne({
            email
        });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            }); // Return a 404 Not Found response if the user does not exist
        }
        res.status(200).json({
                message: "Login successful"
            });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        }); // Return a 500 Internal Server Error response if there is an error during user logout
    }
};
export { 
    registerUser,
    loginUser,
    logoutUser
 }; // Export the registerUser and loginUser functions to be used in other parts of the application