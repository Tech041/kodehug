export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  isApproved: boolean;
  role: "student" | "admin";
  refreshToken: string | null;
}

export type RegisterUserInput = Pick<IUser, "username" | "email" | "password">;
export type LoginUserInput = Pick<IUser, "email" | "password">;

export type AuthResult = {
  user: {
    id: string;
    username: string;
    email: string;
    role: IUser["role"];
    isApproved: boolean;
  };
  token: string;
  refreshToken: string;
};
