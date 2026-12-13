export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  isApproved: boolean;
  role: "student" | "admin";
  refreshToken: string | null;
}
