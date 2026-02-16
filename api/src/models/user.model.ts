import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IUser extends Document {
  username: string
  email: string
  password: string
  avatar?: string
  fullName?: string
  phone?: string
  dob?: Date
  address?: string
  bio?: string
  authProvider?: 'local' | 'google'
  isVerified: boolean
  optCode?:string
  otpExpires?:Date
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    avatar: {
      type: String,
      default:
        'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-image-182145777.jpg',
    },
    fullName: {type: String, trim: true},
    phone: {type: String, trim: true},
    dob: {type: Date, trim: true},
    address: {type: String, trim: true},
    bio: {type: String, trim: true},
    authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
    isVerified: {type: Boolean, default: false},
    optCode: {type: String},
    otpExpires: {type: Date}
  },
  { timestamps: true }
)

const User: Model<IUser> = mongoose.model<IUser>('User', userSchema)
export default User
