import { BasePage } from "./BasePage";
import type { TestUser, UserRole } from "./types";

export class LoginPage extends BasePage {
  login(user: TestUser): string {
    const loginUrl = this.getUrl("/login");
    return `Logging in as ${user.username} at ${loginUrl}`;
  }
}
