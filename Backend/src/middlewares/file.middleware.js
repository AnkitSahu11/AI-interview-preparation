const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf" || file.originalname.toLowerCase().endsWith(".pdf")) {
            return cb(null, true)
        }
        const err = new Error("Only PDF files are allowed for resume upload.")
        err.statusCode = 400
        return cb(err)
    }
})


module.exports = upload