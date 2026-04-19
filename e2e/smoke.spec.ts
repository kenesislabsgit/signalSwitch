import { test, expect } from "@playwright/test";

test("login to inbox happy path", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Enter demo workspace" }).click();

  await expect(page).toHaveURL(/onboarding\/connect/);
  await page.getByRole("button", { name: /Salesforce/i }).click();
  await page.getByRole("button", { name: "Approve Access" }).click();

  await expect(page).toHaveURL(/onboarding\/mapping/);
  await page.getByRole("button", { name: "Start Ingestion" }).click();
  await expect(page).toHaveURL(/onboarding\/ingestion/);

  await page.getByRole("button", { name: "Continue to playbook" }).click();
  await expect(page).toHaveURL(/playbook/);
  await page.getByRole("button", { name: "Activate radar" }).click();

  await expect(page).toHaveURL(/inbox/);
  await expect(page.getByRole("heading", { name: "Signal Inbox" })).toBeVisible();
});
