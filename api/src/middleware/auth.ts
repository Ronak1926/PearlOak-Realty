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
        const trimmed = part.trim()
        if (!trimmed) continue

        const eqIndex = trimmed.indexOf('=')
        if (eqIndex === -1) continue

        const key = trimmed.slice(0, eqIndex).trim()
        const value = trimmed.slice(eqIndex + 1).trim()
        if (key && value) {
            out[key] = decodeURIComponent(value)
        }
    }
    return out
}

// Middleware to require authentication

export const requireAuth = (req: Request, res: Response, next: NextFunction)=> {
    try {
        const cookies = parseCookies(req.headers.cookie)
        let token = cookies['token']

        if (!token) {
            const queryToken = (req.query as Record<string, unknown> | undefined)?.token
            if (typeof queryToken === 'string' && queryToken.trim()) {
                token = queryToken.trim()
            }
        }

        if (!token) {
            const xAuthToken = req.headers['x-auth-token']
            if (typeof xAuthToken === 'string' && xAuthToken.trim()) {
                token = xAuthToken.trim()
            }
        }

        if (!token) {
            const tokenHeader = req.headers['token']
            if (typeof tokenHeader === 'string' && tokenHeader.trim()) {
                token = tokenHeader.trim()
            }
        }

        if (!token) {
            const authHeader = req.headers.authorization
            if (typeof authHeader === 'string' && authHeader.trim()) {
                if (authHeader.toLowerCase().startsWith('bearer ')) {
                    token = authHeader.slice(7).trim()
                } else {
                    token = authHeader.trim()
                }
            }
        }

        if (!token) {
            const isProd = process.env.NODE_ENV === 'production'
            const authHeader = req.headers.authorization
            const xAuthToken = req.headers['x-auth-token']
            return res.status(401).json({
                success: false,
                isAuthenticated: false,
                message: "Missing authentication token",
                ...(isProd
                    ? {}
                    : {
                        debug: {
                            hasCookieHeader: Boolean(req.headers.cookie),
                            hasTokenCookie: Boolean(cookies['token']),
                            hasAuthorizationHeader: typeof authHeader === 'string' && Boolean(authHeader.trim()),
                            authorizationHeaderPrefix: typeof authHeader === 'string' ? authHeader.slice(0, 12) : null,
                            hasXAuthTokenHeader: typeof xAuthToken === 'string' && Boolean(xAuthToken.trim()),
                        },
                    }),
            })
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ success: false, message: "JWT secret not configured" })
        }

        // now verify that token

        const decoded = jwt.verify(token, process.env.JWT_SECRET) as {id?: string}

        // check if token contains the user Id 

        if(!decoded?.id) {
            return res.status(401).json({
                success: false,
                isAuthenticated: false,
                message: 'Invalid authentication token'
            })
        }

        // store that userid on the request for the future handlers

        req.userId = decoded.id
        next()
    } catch {
        return res.status(401).json({
            success: false, 
            isAuthenticated: false,
            message: 'Invalid authentication token'
        })
    }
}