export class BasePage {
  readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  getUrl(path: string): string {
    return `${this.baseUrl}${path}`;
  }
}
