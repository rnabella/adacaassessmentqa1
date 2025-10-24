import { By, until, WebDriver } from "selenium-webdriver";

export class LoginPage {
  private driver: WebDriver;
  private usernameField = By.id("user-name");
  private passwordField = By.id("password");
  private loginButton = By.id("login-button");
  private errorMessage = By.css("[data-test='error']");
  private inventoryContainer = By.id("inventory_container");

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  async open(): Promise<void> {
    await this.driver.get("https://www.saucedemo.com/");
    await this.driver.wait(until.elementLocated(this.usernameField), 10000);
  }

  async login(username: string, password: string): Promise<void> {
    const user = await this.driver.findElement(this.usernameField);
    const pass = await this.driver.findElement(this.passwordField);
    const btn = await this.driver.findElement(this.loginButton);

    await user.clear();
    await user.sendKeys(username);
    await pass.clear();
    await pass.sendKeys(password);
    await btn.click();
  }

  async isLoginSuccessful(): Promise<boolean> {
    try {
      await this.driver.wait(until.elementLocated(this.inventoryContainer), 5000);
      return true;
    } catch {
      return false;
    }
  }

  async getErrorMessage(): Promise<string | null> {
    try {
      const el = await this.driver.findElement(this.errorMessage);
      return await el.getText();
    } catch {
      return null;
    }
  }
}
