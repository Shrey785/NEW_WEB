import dotenv from "dotenv"; //dependency to exctract environment variables in all our server
import connectDB from "./config/database.js"; //import the connectDB function from the database.js file to connect to the database
import app from "./app.js"; //import the express application from the app.js file
dotenv.config({
    path: './.env',
    override: true
}); 

const envResult = dotenv.config({ path: "./.env" });
if (envResult.error) {
    console.error("Error loading .env file:", envResult.error);
    process.exit(1);
}
console.log("MongoDB URI loaded:", Boolean(process.env.MONGODB_URI));

const startServer = async () => {
    try {
        await connectDB(); //connect to the database before starting the server

        app.on('error',(error)=> {
            console.log('Error starting the server:', error);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port :
                ${process.env.PORT}`);
        });
    } catch (error) {
        console.error('Error connecting to the database:', err);
    }
}

startServer(); //call the startServer function to start the server and connect to the database