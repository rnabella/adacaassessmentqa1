import { test, expect } from "@playwright/test";
import { addTimestamp } from "../utils/stringUtil";

test("Playwright demo - Add To-Do item", async ({ page }) => {
  await page.goto("https://todomvc.com/examples/react/");
  const newItem = addTimestamp("Playwright Task");
  await page.fill(".new-todo", newItem);
  await page.keyboard.press("Enter");
  const todo = page.locator(".todo-list li");
  await expect(todo).toContainText(newItem);
  console.log(`✅ Playwright Test: Successfully added ${newItem}`);
});
