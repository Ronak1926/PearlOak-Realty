import type {Request, Response, NextFunction} from 'express'

import jwt from "jsonwebtoken"
// Extend the express so req can include the userId

declare module 'express-serve-static-core' {
    interface Request {
        userId?: string
    }
}

// simple cookie parser

function parseCookies(cookieHeader: string | undefined) {
    const out : Record<string, string> = {}
    if(!cookieHeader) return out

    for(const part of cookieHeader.split(';')) {
        const [key, value] = part.split("=")
        if (key && value) {
            out[key.trim()] = decodeURIComponent(value.trim())            
        }
        console.log("out : " , out)
        return out
    }
}

// Middleware to require authentication

export const requireAuth = (req: Request, res: Response, next: NextFunction)=> {
    try {
        const cookies = parseCookies(req.headers.cookie)
        let token = "";
        //get jwt from "token" cookie
        if(cookies) {
            token = cookies['token']
        }
        if(!token)
            return res.status(401).json({success: false, message: "Unauthorized User"})

        // now verify that token

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {id?: string}

        // check if token contains the user Id 

        if(!decoded?.id) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized User'
            })
        }

        // store that userid on the request for the future handlers

        req.userId = decoded.id
        next()
    } catch {
        return res.status(401).json({
            success: false, 
            message: 'Unauthrized User'
        })
    }
}