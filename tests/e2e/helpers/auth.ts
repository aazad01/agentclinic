import type { Page } from "@playwright/test";

export async function loginAsStaff(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Username").fill("staff");
  await page.getByLabel("Password").fill("clinic123");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL("/dashboard");
}
