import type { Request, Response } from 'express'
import User from '../models/user.model'
export const test = (req: Request, res: Response) => {
  res.send('Hello')
}

export const deleteMe = async (req: Request, res: Response) => {
  try{
    const userId = req.userId as string | undefined

    // User is not found
    if(!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User"
      })
    }
    // check if user is exist or not

    const exists = await User.findById(userId)
    if(!exists){
      return res.status(401).json({
        success: false,
        message:"User not found"
      })
    }
    // delete the user account 

    await User.findByIdAndDelete(userId)
    
    // after deleting the cookie user should logout 
    const isProd = process.env.NODE_ENV === 'production'
    res.cookie("token","", {
      httpOnly: true,
      secure:isProd,
      sameSite: isProd?'none':'lax',
      expires:new Date(0) // expires immediately
    })

    return res.status(200).json({
      success: true,
      message: 'Account Deleted'
    }) 
  } catch(error: unknown) {
      const message =
        typeof error === 'object' && error && 'message' in error
          ? String((error as { message?: unknown }).message)
          : undefined
      return res.status(500).json({
        success: false,
        message: message || "Failed to delete account"
      })
  }
}
