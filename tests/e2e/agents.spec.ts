import { test, expect } from "@playwright/test";

test.describe("Agent list (/agents)", () => {
  test("renders seeded agents", async ({ page }) => {
    await page.goto("/agents");
    await expect(page.getByRole("heading", { name: "Patients on file" })).toBeVisible();
    // Seed includes agents named Opus, Gemini Flash, GPT-4o, Llama Scout
    await expect(page.getByText("Opus").first()).toBeVisible();
    await expect(page.getByText("Gemini Flash").first()).toBeVisible();
  });

  test("agent card links to detail page", async ({ page }) => {
    await page.goto("/agents");
    await page.getByText("Opus").first().click();
    await expect(page).toHaveURL(/\/agents\/\d+/);
    await expect(page.getByRole("heading", { name: "Opus" })).toBeVisible();
  });

  test("status badges are visible", async ({ page }) => {
    await page.goto("/agents");
    await expect(page.getByText("Active").first()).toBeVisible();
  });
});

test.describe("Agent detail (/agents/[id])", () => {
  test("renders chief complaints", async ({ page }) => {
    await page.goto("/agents");
    await page.getByText("Opus").first().click();
    await expect(page.getByRole("heading", { name: /chief complaints/i })).toBeVisible();
    await expect(page.getByText("Context Window Anxiety")).toBeVisible();
  });

  test("renders assigned therapy badges", async ({ page }) => {
    await page.goto("/agents");
    await page.getByText("Opus").first().click();
    // Target the therapy badge specifically, not the <option> in the prescribe form
    await expect(page.locator("li.bg-purple-100", { hasText: "Context Reset" })).toBeVisible();
  });

  test("returns 404 for unknown agent id", async ({ page }) => {
    const response = await page.goto("/agents/99999");
    expect(response?.status()).toBe(404);
  });
});
