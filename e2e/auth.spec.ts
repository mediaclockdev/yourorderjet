import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForFunction(() =>
    Object.keys(document.querySelector("main form") ?? {}).some((key) => key.startsWith("__react")),
  );
}
const field = (page: Page, name: string) => page.locator("input").and(page.getByLabel(name)).filter({ visible: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

test("/ opens login, which needs a valid email and a password, and keeps them out of the URL", async ({ page }) => {
  await open(page, "/");
  await expect(page).toHaveURL(/\/login$/);
  await button(page, "Login").click();
  await expect(page.getByText("Enter your email.")).toBeVisible();
  await expect(page.getByText("Enter your password.")).toBeVisible();
  await expect(field(page, "Email")).toBeFocused();
  await field(page, "Email").fill("chef");
  await field(page, "Password").fill("test-only");
  await expect(page.getByText(/Enter a valid email/)).toBeVisible();
  await field(page, "Email").fill("chef@test.example");
  await button(page, "Login").click();
  await expect(page).toHaveURL(/\/setup\/profile$/);
});

test("forgot password is its own page, does not pretend to send an email, and goes back", async ({ page }) => {
  await open(page, "/login");
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page).toHaveURL(/\/login\/forgot-password$/);
  await expect(page.getByRole("heading", { name: "Forgot password" })).toBeVisible();
  await button(page, "Reset password").click();
  await expect(page.getByText("Enter your email.").filter({ visible: true })).toBeVisible();
  await field(page, "Email").fill("chef@test.example");
  await button(page, "Reset password").click();
  await expect(page.getByText(/No email has been sent/)).toBeVisible();
  await page.getByRole("link", { name: "Back to login" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(button(page, "Login")).toBeVisible();
});

test("sign up opens from login and needs every field", async ({ page }) => {
  await open(page, "/login");
  await page.getByRole("link", { name: /Sign up here/ }).click();
  await expect(page.getByRole("heading", { name: "Get access now" })).toBeVisible();
  await button(page, "Agree and Continue").click();
  await expect(page.getByText(/^Enter your /).filter({ visible: true })).toHaveCount(5);
  const details = { "Restaurant Name": "Test Diner", "Email Id": "chef@test.example", "First Name": "Test", "Last Name": "Chef", Password: "test-only" };
  for (const [name, value] of Object.entries(details)) await field(page, name).fill(value);
  await button(page, "Agree and Continue").click();
  await expect(page).toHaveURL(/\/setup\/profile$/);
  await page.getByRole("link", { name: "5. Account Confirmation" }).click();
  await expect(page.getByText("chef@test.example").filter({ visible: true })).toBeVisible();
});

test("the setup screen behind sign up cannot be reached with Tab", async ({ page }) => {
  await open(page, "/signup");
  await page.keyboard.press("Tab");
  await expect(field(page, "Restaurant Name")).toBeFocused();
});

for (const path of ["/login", "/signup"]) {
  test(`the eye on ${path} shows and hides the password without sending the form`, async ({ page }) => {
    await open(page, path);
    const password = field(page, "Password");
    await password.fill("test-only");
    await button(page, "Show password").click();
    await expect(password).toHaveAttribute("type", "text");
    await button(page, "Hide password").click();
    await expect(password).toHaveAttribute("type", "password");
    await expect(password).toHaveValue("test-only");
    await expect(page.getByText(/^Enter your /)).toHaveCount(0);
  });
}

for (const path of ["/login", "/login/forgot-password", "/signup"]) {
  test(`${path} fits a 320px screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}
