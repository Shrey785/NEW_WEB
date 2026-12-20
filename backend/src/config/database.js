import mongoose from "mongoose";
import dns from "node:dns";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

//async function is used when you want one task to complete before the next one starts. It is used to handle asynchronous operations in JavaScript, allowing you to write code that looks synchronous but actually performs asynchronous tasks
const connectDB = async () => {
    try {
        const connectioInstance = await mongoose.connect
        (`${process.env.MONGODB_URI}`) //connect to the database using the connection string stored in the environment variable MONGO_URI
        console.log(`\n MongoDB connected: 
            ${connectioInstance.connection.host}`) //log the host of the connected database to the console
    }catch (error) {                                 // use to catch the errors if the app crashes 
        console.error('Error connecting to MongoDB:', error)
        process.exit(1) //exit the process with a non-zero status code to indicate an error
    }
}

export default connectDB;