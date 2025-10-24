import { buildDriver } from "../utils/driverSetup";
import { LoginPage } from "../pages/loginPage";
import fs from "fs";
import path from "path";

(async function runLoginTest() {
  const driver = await buildDriver();
  const loginPage = new LoginPage(driver);
  const shotsDir = path.resolve("reports", "screenshots");
  fs.mkdirSync(shotsDir, { recursive: true });

  try {
    console.log("🚀 Starting Login Test on SauceDemo...");
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    const success = await loginPage.isLoginSuccessful();

    if (success) {
      console.log("✅ Login successful — Inventory page loaded!");
    } else {
      const errorMsg = await loginPage.getErrorMessage();
      throw new Error(`Login failed — ${errorMsg || "Unknown error"}`);
    }

    console.log("🎉 Login Test Completed Successfully");
  } catch (error: any) {
    console.error("❌ Login Test Failed:", error?.message || error);
    const screenshotPath = path.resolve(shotsDir, `login_error_${Date.now()}.png`);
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
