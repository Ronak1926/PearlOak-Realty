import { type UploadApiErrorResponse, type UploadApiResponse, v2 as cloudinary } from 'cloudinary'

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

export function assertCloudinaryConfigured() {
    if(!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error("Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET in .env")
    }
}

// The upload_stream method takes advantage of Node.js's stream functionality. It's useful when you receive a file as a stream from your users or if the file in your storage is large and you don't want to load it all to memory.

export async function uploadBuffer(buffer: Buffer, folder = 'properties') {
    assertCloudinaryConfigured()
    return new Promise<{url:string, publicId:string}>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {folder, resource_type:'image'},
            (error: UploadApiErrorResponse | undefined, result: UploadApiResponse | undefined) => {
                if(error || !result){
                    return reject(error || new Error('Upload failed'))
                } 
                resolve({url: result.secure_url, publicId: result.public_id})
            }
        )
        stream.end(buffer)
    })
}

export async function deleteByPublicId(publicId: string) {
    assertCloudinaryConfigured()
    await cloudinary.uploader.destroy(publicId)
}