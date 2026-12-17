const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://ai-interview-preparation.vercel.app",
    ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map(o => o.trim()).filter(Boolean) : [])
];

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            const err = new Error("Not allowed by CORS");
            err.statusCode = 403;
            callback(err);
        }
    },
    credentials: true
}));

// Routes
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

// Global error handler
app.use((err, req, res, next) => {
    if (err.name === "MulterError") {
        return res.status(400).json({
            message: err.code === "LIMIT_FILE_SIZE"
                ? "Resume file size must be 5MB or less."
                : err.message
        });
    }

    if (err.statusCode) {
        return res.status(err.statusCode).json({
            message: err.message
        });
    }

    console.error(err);

    return res.status(500).json({
        message: "Internal server error."
    });
});

module.exports = app;