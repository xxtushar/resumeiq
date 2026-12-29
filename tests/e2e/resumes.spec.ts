import { test, expect } from "@playwright/test";

test("a visitor builds a resume and downloads the PDF without an account", async ({ page }) => {
  await page.goto("/resume-builder");
  await page.getByLabel("Full name").fill("Jordan Example");
  await expect(page.getByText(/ATS score \d+/)).toBeVisible();

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download PDF" }).click();
  expect((await download).suggestedFilename()).toBe("Jordan_Example_Resume.pdf");
});

// Needs a confirmed account: E2E_EMAIL=... E2E_PASSWORD=... npm run test:e2e
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;

test("create, rename and delete a saved resume", async ({ page }) => {
  test.skip(!email || !password, "Set E2E_EMAIL and E2E_PASSWORD to run");
  const title = `e2e-${Date.now()}`;

  await page.goto("/login");
  await page.getByLabel("Email").fill(email!);
  await page.getByLabel("Password").fill(password!);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.waitForURL("**/dashboard");

  await page.goto("/builder/new");
  await page.getByLabel("Draft title").fill(title);
  await page.getByRole("button", { name: "Start building" }).click();
  await page.waitForURL(/\/builder\/[0-9a-f-]{36}$/);

  await page.goto("/dashboard");
  await page.getByRole("button", { name: `Actions for ${title}` }).click();
  await page.getByRole("menuitem", { name: "Rename" }).click();
  const renamed = `${title}-renamed`;
  await page.getByLabel("Resume title").fill(renamed);
  await page.getByRole("button", { name: "Save" }).click();

  const menu = page.getByRole("button", { name: `Actions for ${renamed}` });
  await menu.click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(menu).toHaveCount(0);
});
