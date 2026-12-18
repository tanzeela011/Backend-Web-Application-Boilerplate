
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});







// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
