import { Schema, model } from "mongoose";

export interface IUser {
    name: string;
    email: string;
    password?: string;
    googleId?: string;
      role: "user" | "admin";
    refreshToken?: string | undefined;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    googleId: {
      type: String
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },
    refreshToken: {
      type: String
    }
  },
  {
    timestamps: true
  }
);
const User = model<IUser>("User", userSchema)
export default User;