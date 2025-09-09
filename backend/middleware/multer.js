import multer from "multer";

// Create Storage configuration
const storage = multer.diskStorage({
    filename: function(req,file,callback) {
        callback(null,file.originalname)
    }
})

// Create upload middleware
const upload = multer({storage});

export default upload;