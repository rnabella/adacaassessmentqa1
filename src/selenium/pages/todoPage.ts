import { By, until, WebDriver, WebElement } from "selenium-webdriver";

export class TodoPage {
  private driver: WebDriver;
  private todoInput = By.css(".new-todo");
  private todoListItems = By.css(".todo-list li");

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  async open(): Promise<void> {
    await this.driver.get("https://todomvc.com/examples/react/");
    await this.driver.wait(until.elementLocated(this.todoInput), 10000);
  }

  async addItem(item: string): Promise<void> {
    const input = await this.driver.wait(until.elementLocated(this.todoInput), 5000);
    await input.sendKeys(item + "\n");
    // Wait until item appears in the list
    await this.driver.wait(async () => {
      const items = await this.driver.findElements(this.todoListItems);
      return items.length > 0;
    }, 5000);
  }

  async getItems(): Promise<WebElement[]> {
    return this.driver.findElements(this.todoListItems);
  }

  async deleteFirstItem(): Promise<void> {
    const firstItem = await this.driver.wait(until.elementLocated(this.todoListItems), 5000);
    // Hover to reveal the destroy (x) button
    await this.driver.actions({ bridge: true }).move({ origin: firstItem }).perform();
    const destroyBtn = await firstItem.findElement(By.css(".destroy"));
    await destroyBtn.click();
    // Wait until the item count decreases
    await this.driver.sleep(300); // small wait for animation
  }

  async getTodoCount(): Promise<number> {
    const items = await this.getItems();
    return items.length;
  }
}
