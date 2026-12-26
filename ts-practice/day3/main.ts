import { loadUsers, findByRole } from "./loadUsers";
import { LoginPage } from "./LoginPage";

const filePath = "ts-practice/day3/users.json";

async function main(): Promise<void> {
  try {
    const users = await loadUsers(filePath);

    const adminUsers = findByRole(users, "admin");

    const loginPage = new LoginPage("https://example.com");

    for (const admin of adminUsers) {
      console.log(loginPage.login(admin));
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.log(`Could not log in users from ${filePath}: ${reason}`);
  }
}

main();
