import { test, expect } from "@playwright/test";
import { loginAsStaff } from "./helpers/auth";

test.describe("Add complaint form", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStaff(page);
    await page.goto("/agents");
    await page.getByText("Opus").first().click();
  });

  test("inline form is accessible via summary toggle", async ({ page }) => {
    await page.getByText("+ Add complaint").click();
    await expect(page.getByLabel("Complaint")).toBeVisible();
    await expect(page.getByLabel("Severity")).toBeVisible();
    await expect(page.getByLabel("Onset date")).toBeVisible();
  });

  test("submitting valid data adds complaint and clears form", async ({ page }) => {
    await page.getByText("+ Add complaint").click();
    await page.getByLabel("Complaint").fill("Recursive Loop Disorder");
    await page.getByLabel("Severity").selectOption("HIGH");
    await page.getByLabel("Onset date").fill("2026-04-01");
    await page.getByRole("button", { name: "Save complaint" }).click();
    await expect(page.getByText("Recursive Loop Disorder")).toBeVisible();
    // Form input should be cleared after success
    await page.getByText("+ Add complaint").click();
    await expect(page.getByLabel("Complaint")).toHaveValue("");
  });

  test("submitting empty name shows inline error", async ({ page }) => {
    await page.getByText("+ Add complaint").click();
    await page.getByLabel("Onset date").fill("2026-04-01");
    await page.getByRole("button", { name: "Save complaint" }).click();
    await expect(page.getByText(/required/i)).toBeVisible();
  });

  test("unauthenticated submission is blocked with an auth error", async ({ browser }) => {
    // Use a fresh context with no session cookies
    const ctx = await browser.newContext();
    const unauthPage = await ctx.newPage();
    await unauthPage.goto("/agents");
    await unauthPage.getByText("Opus").first().click();
    await unauthPage.getByText("+ Add complaint").click();
    await unauthPage.getByLabel("Complaint").fill("Sneaky Complaint");
    await unauthPage.getByLabel("Severity").selectOption("LOW");
    await unauthPage.getByLabel("Onset date").fill("2026-04-01");
    await unauthPage.getByRole("button", { name: "Save complaint" }).click();
    await expect(unauthPage.getByText(/must be signed in/i)).toBeVisible();
    await expect(unauthPage.getByText("Sneaky Complaint")).not.toBeVisible();
    await ctx.close();
  });
});
