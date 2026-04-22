import { test, expect } from "@playwright/test";
import { loginAsStaff } from "./helpers/auth";

test.describe("Auth", () => {
  test("login page renders", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "AgentClinic" })).toBeVisible();
    await expect(page.getByLabel("Username")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
  });

  test("invalid credentials show inline error", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Username").fill("wrong");
    await page.getByLabel("Password").fill("wrong");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Invalid username or password")).toBeVisible();
    expect(page.url()).toContain("/login");
  });

  test("valid credentials redirect to /dashboard", async ({ page }) => {
    await loginAsStaff(page);
    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByRole("heading", { name: /welcome back/i })).toBeVisible();
  });

  test("sign out clears session and redirects to /login", async ({ page }) => {
    await loginAsStaff(page);
    await page.getByRole("button", { name: /sign out/i }).click();
    await expect(page).toHaveURL("/login");
  });
});
