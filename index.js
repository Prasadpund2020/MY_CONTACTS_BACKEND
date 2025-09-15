const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnection");
const app = express();
const dotenv = require("dotenv").config();

const port = process.env.PORT || 5001;

connectDb();

// Middleware
app.use(express.json());

// Routes
app.use("/api/contacts", require("./routes/contactRoutes"));

app.use(errorHandler);

// Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
