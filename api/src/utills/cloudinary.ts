import { type UploadApiErrorResponse, type UploadApiResponse, v2 as cloudinary } from 'cloudinary'

let isConfigured = false

function configureCloudinaryOnce() {
    if (isConfigured) return

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim()
    const apiKey = process.env.CLOUDINARY_API_KEY?.trim()
    const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim()

    if (cloudName && apiKey && apiSecret) {
        cloudinary.config({
            cloud_name: cloudName,
            api_key: apiKey,
            api_secret: apiSecret,
        })
        isConfigured = true
    }
}

export function assertCloudinaryConfigured() {
    configureCloudinaryOnce()
    if(!process.env.CLOUDINARY_CLOUD_NAME?.trim() || !process.env.CLOUDINARY_API_KEY?.trim() || !process.env.CLOUDINARY_API_SECRET?.trim()) {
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