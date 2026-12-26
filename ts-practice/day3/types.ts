export type UserRole = "admin" | "customer";

export interface TestUser {
  readonly id: number;
  username: string;
  password: string;
  role: UserRole;
  email?: string;
}
