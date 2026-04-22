import { test, expect } from "@playwright/test";

test.describe("Appointments dashboard (/appointments)", () => {
  test("renders page heading", async ({ page }) => {
    await page.goto("/appointments");
    await expect(page.getByRole("heading", { name: "Upcoming sessions" })).toBeVisible();
  });

  test("renders seeded appointments", async ({ page }) => {
    await page.goto("/appointments");
    // Seed includes appointments for Opus and Gemini Flash
    await expect(page.getByText("Opus").or(page.getByText("Gemini Flash")).first()).toBeVisible();
  });

  test("agent name links to agent detail", async ({ page }) => {
    await page.goto("/appointments");
    const agentLink = page.getByRole("link", { name: /Opus|Gemini Flash/i }).first();
    await agentLink.click();
    await expect(page).toHaveURL(/\/agents\/\d+/);
  });

  test("sidebar Appointments link navigates correctly", async ({ page }) => {
    await page.goto("/agents");
    await page.getByRole("link", { name: "Appointments" }).click();
    await expect(page).toHaveURL("/appointments");
  });
});
