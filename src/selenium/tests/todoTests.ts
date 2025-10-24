import { TodoPage } from "../pages/todoPage";
import { buildDriver } from "../utils/driverSetup";
import fs from "fs";
import path from "path";
import { addTimestamp } from "../../utils/stringUtil";

interface TestData {
  todos: string[];
}

(async function runSeleniumTests() {
  const driver = await buildDriver();
  const todoPage = new TodoPage(driver);

  // Ensure screenshot directory exists
  const shotsDir = path.resolve("reports", "screenshots");
  fs.mkdirSync(shotsDir, { recursive: true });

  try {
    const dataPath = path.resolve("data", "testData.json");
    const raw = fs.readFileSync(dataPath, "utf-8");
    const data: TestData = JSON.parse(raw);

    console.log("🚀 Starting Selenium Test Suite...");
    await todoPage.open();

    // Add items (data-driven)
    for (const todo of data.todos) {
      const item = addTimestamp(todo);
      await todoPage.addItem(item);
      console.log(`✅ Added: ${item}`);
    }

    let count = await todoPage.getTodoCount();
    console.log(`📋 Current To-Do Count: ${count}`);

    // Delete first item
    if (count > 0) {
      await todoPage.deleteFirstItem();
      console.log("🗑️ Deleted first To-Do item");
    }

    const updated = await todoPage.getTodoCount();
    console.log(`📋 Updated To-Do Count: ${updated}`);

    // Basic assertion-style checks with console output
    if (updated > count) {
      throw new Error("Item count increased unexpectedly after delete.");
    }

    console.log("🎉 Selenium Tests Completed Successfully");
  } catch (error: any) {
    console.error("❌ Test Failed:", error?.message || error);
    const screenshotPath = path.resolve("reports", "screenshots", `error_${Date.now()}.png`);
    try {
      const image = await driver.takeScreenshot();
      fs.writeFileSync(screenshotPath, image, "base64");
      console.log(`📸 Screenshot captured at ${screenshotPath}`);
    } catch (e) {
      console.error("⚠️ Failed to capture screenshot:", e);
    }
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
