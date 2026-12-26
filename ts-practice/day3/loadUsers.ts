import { readFile } from "node:fs/promises";
import type { TestUser, UserRole } from "./types";

export async function loadUsers(filePath: string): Promise<TestUser[]> {
  const userRecordsContent = await readFile(filePath, "utf-8");
  return JSON.parse(userRecordsContent);
}

export function findByRole(users: TestUser[], role: UserRole): TestUser[] {
  return users.filter((user) => user.role === role);
}
