import { Builder, WebDriver } from "selenium-webdriver";

export async function buildDriver(): Promise<WebDriver> {
  // Uses system-installed Chrome on Windows. Ensure Chrome is installed.
  const driver = await new Builder().forBrowser("chrome").build();
  await driver.manage().setTimeouts({ implicit: 0, pageLoad: 30000, script: 30000 });
  await driver.manage().window().maximize();
  return driver;
}
