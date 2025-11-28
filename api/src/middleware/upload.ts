import multer from 'multer'

const storage = multer.memoryStorage()
function fileFilter(_req: any, file:Express.Multer.File,cb:multer.FileFilterCallback){
    if(file.mimetype.startsWith('images/')) {
        cb(null,true)
    }
    else {
        cb(new Error('Only image Files are allowed'))
    }
}

export const upload = multer({
    storage, fileFilter, limits:{
        fileSize: 10*1024*1024
    }
})

export const uploadPropetyImages = upload.array('images',6)