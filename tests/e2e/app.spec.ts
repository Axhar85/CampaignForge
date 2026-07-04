import { expect, test } from "@playwright/test";

test("CampaignForge renders the builder and subscription flow", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "CampaignForge" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Landing Page Builder" })).toBeVisible();
  await page.getByRole("button", { name: "Subscribe now" }).first().click();
  await expect(page.getByText("Enter phone number")).toBeVisible();
});
