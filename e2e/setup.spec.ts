import { readFile } from "node:fs/promises";
import { test as base, expect, type Locator, type Page } from "@playwright/test";

const steps = [
  { path: "/setup/profile", count: "1 / 4", link: "1. Profile", heading: "Restaurant Profile", progress: 25 },
  { path: "/setup/location", count: "2 / 4", link: "2. Location", heading: /exact location/, progress: 50 },
  { path: "/setup/website", count: "3 / 4", link: "3. Restaurant website", heading: "Restaurant website", progress: 75 },
  { path: "/setup/cuisine", count: "4 / 4", link: "4. Cuisine setup", heading: "Restaurant cuisine", progress: 100 },
  { path: "/setup/pickup", count: "1 / 5", link: "Pickup", heading: /offer pickup/, progress: 20 },
  { path: "/setup/table-reservation", count: "2 / 5", link: "Table reservation", heading: "Table reservation", progress: 40 },
  { path: "/setup/on-premise", count: "3 / 5", link: "On premise", heading: "On premise", progress: 60 },
  { path: "/setup/opening-hours", count: "4 / 5", link: "Opening hours", heading: "When are you open?", progress: 80 },
  { path: "/setup/scheduled-orders", count: "5 / 5", link: "Scheduled orders", heading: "Scheduled orders", progress: 100 },
  { path: "/setup/taxation", count: "1 / 2", link: "Taxation", heading: "Pricing & Taxes", progress: 50 },
  { path: "/setup/payment-methods", count: "2 / 2", link: "Payment methods", heading: "Payment Methods", progress: 100 },
  { path: "/setup/menu", count: "1 / 2", link: "Menu setup", heading: "Menu", progress: 50 },
];
const [PROFILE, LOCATION, WEBSITE, CUISINE, PICKUP, TABLES, PREMISE, HOURS, SCHEDULED, TAXATION, PAYMENT, MENU] = steps.map((step) => step.path);
const MENU_ITEM = "/setup/menu/items";
const groupTitles = ["Restaurant basics", "Services & opening hours", "Payment methods & taxes", "Menu Setup"];
const groupOf = (step: number) => (step < 4 ? 0 : step < 9 ? 1 : step < 11 ? 2 : 3);
/** Whether a step's sidebar group starts open on a screen. */
const startsOpen = (path: string, group: number) =>
  group === 0 ? ![TAXATION, PAYMENT, MENU].includes(path)
  : group === 1 ? [LOCATION, PICKUP, TABLES, PREMISE, HOURS, SCHEDULED].includes(path)
  : [[TAXATION, PAYMENT], [MENU]][group - 2].includes(path);

// Every test also fails on console errors, uncaught exceptions and failed (4xx/5xx) requests.
const test = base.extend<{ cleanPage: void }>({
  cleanPage: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") problems.push(`console: ${message.text()}`);
      });
      page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
      page.on("response", (response) => {
        if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
      });
      await use();
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

// The pages are prerendered, so input sent before hydration would be lost.
async function hydrated(page: Page) {
  await page.waitForFunction(() =>
    ["header button", "main h1"].every((selector) => {
      const element = document.querySelector(selector);
      return element && Object.keys(element).some((key) => key.startsWith("__react"));
    }),
  );
}

async function open(page: Page, path: string) {
  await page.goto(path);
  await hydrated(page);
}

// Locators are by role: Next keeps earlier steps mounted but hidden, and roles skip hidden elements.
const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: true });
const field = (page: Page, name: string | RegExp) => page.getByRole("textbox", { name });
const profileDetails = {
  "Restaurant Name": "Test Diner",
  "Street Address": "9 Edited Road",
  "Contact Phone": "0400000000",
  "Support Email": "chef@test.example",
};
/** The profile starts empty and every field is required. */
async function fillProfile(page: Page) {
  for (const [name, value] of Object.entries(profileDetails)) await field(page, name).fill(value);
}
const stepsNav = (page: Page) => page.getByRole("navigation", { name: "Setup steps" });
const stepLink = (page: Page, step: number) =>
  stepsNav(page).getByRole("link", { name: steps[step].link });
const map = (page: Page) => page.getByRole("img", { name: /^Map of/ });
const pin = (page: Page) => page.getByRole("button", { name: /pin/i }).and(page.getByRole("button", { name: /arrow keys/i }));

async function expectStep(page: Page, step: number) {
  await expect(page).toHaveURL(steps[step].path);
  await expect(page.getByRole("heading", { level: 1, name: steps[step].heading })).toBeVisible();
}

/** The name also says "(completed)" on the later sections. */
const groupToggle = (page: Page, title: string) =>
  stepsNav(page).getByRole("button", { name: new RegExp(`^${title}( \\(completed\\))?$`) });

async function goToStep(page: Page, step: number) {
  const toggle = groupToggle(page, groupTitles[groupOf(step)]);
  if ((await toggle.getAttribute("aria-expanded")) === "false") await toggle.click();
  await stepLink(page, step).click();
  await expectStep(page, step);
}

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  if (!rect) throw new Error("element has no box");
  return rect;
}

async function expectAt(locator: Locator, x: number, y: number) {
  await expect
    .poll(async () => {
      const now = await box(locator);
      return Math.max(Math.abs(now.x - x), Math.abs(now.y - y));
    }, `should be at ${x}, ${y}`)
    .toBeLessThan(1.5);
}

async function drag(page: Page, target: Locator, dx: number, dy: number) {
  const { x, y, width, height } = await box(target);
  const from = { x: x + width / 2, y: y + height / 2 };
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + dx, from.y + dy, { steps: 8 });
  await page.mouse.up();
}

// These inputs are visually hidden, so click what a mouse user clicks: the label around them.
async function clickLabel(input: Locator) {
  const before = await input.isChecked();
  await input.locator("..").click();
  await expect(input).toBeChecked({ checked: !before });
}

async function expectNoOverflow(page: Page, width: number) {
  const wide = await page.evaluate(() =>
    [document.documentElement, ...document.querySelectorAll("body, main, header, nav, aside")]
      .filter((element) => element.clientWidth && element.scrollWidth > element.clientWidth)
      .map((element) => element.tagName),
  );
  expect(wide).toEqual([]);
  // Clipped containers hide overflow from scrollWidth, so check the controls themselves too.
  for (const control of await page.getByRole("button").or(page.getByRole("link")).all()) {
    const rect = await box(control);
    if (rect.width <= 1) continue; // visually hidden until focused, like the skip link
    expect(rect.x, `${control}`).toBeGreaterThanOrEqual(0);
    expect(rect.x + rect.width, `${control}`).toBeLessThanOrEqual(width);
  }
}

async function tabTo(page: Page, target: Locator) {
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab");
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
  throw new Error(`${target} cannot be reached with Tab`);
}

async function expectCuisines(page: Page, names: string[]) {
  await expect(page.getByText(`${names.length} selected`, { exact: true }).filter({ visible: true })).toBeVisible();
  await expect
    .poll(async () => {
      const removers = await page.getByRole("button", { name: /^Remove / }).all();
      const labels = await Promise.all(removers.map((item) => item.getAttribute("aria-label")));
      return labels.map((label) => label?.replace("Remove ", "")).sort();
    })
    .toEqual([...names].sort());
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(names.length);
  for (const name of names) {
    await expect(page.getByRole("checkbox", { name, exact: true })).toBeChecked();
  }
}

test("the wizard runs from / to the last step", async ({ page }) => {
  await open(page, "/");
  await expectStep(page, 0);
  await fillProfile(page);
  await button(page, "Save & Continue").click();
  await expectStep(page, 1);
  await page.getByRole("link", { name: "Next", exact: true }).click();
  await expectStep(page, 2);
  await button(page, "Next").click();
  await expectStep(page, 3);

  const status = page.getByRole("status");
  for (const name of ["Pizza", "Burger", "Pasta"]) await button(page, `Remove ${name}`).click();
  await expect(status).toBeEmpty();
  await button(page, "Next").click();
  await expect(status).toContainText(/at least one/i);
  await expectStep(page, 3);
  await clickLabel(page.getByRole("checkbox", { name: "Pizza" }));
  await button(page, "Next").click();
  await expectStep(page, 4);

  await page.getByRole("link", { name: "Back", exact: true }).click();
  await expectStep(page, 3);
  await button(page, "Next").click();
  await expectStep(page, 4);
  await button(page, "Save & Continue").click();
  for (const step of [5, 6, 7]) {
    await expectStep(page, step);
    await button(page, "Next").click();
  }
  await expectStep(page, 8);
  await button(page, "Next").click();
  for (const step of [9, 10]) {
    await expectStep(page, step);
    await button(page, "Save & Continue").click();
  }
  await expectStep(page, 11);
});

test("the wizard can be completed with the keyboard only", async ({ page }) => {
  await open(page, PROFILE);
  for (const [name, value] of Object.entries(profileDetails)) {
    await tabTo(page, field(page, name));
    await page.keyboard.type(value);
  }
  await tabTo(page, button(page, "Save & Continue"));
  await page.keyboard.press("Enter");
  await expectStep(page, 1);
  await tabTo(page, page.getByRole("link", { name: "Next", exact: true }));
  await page.keyboard.press("Enter");
  await expectStep(page, 2);
  await tabTo(page, page.getByRole("radio", { name: "Yes" }));
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "No" })).toBeChecked();
  await tabTo(page, button(page, "Next"));
  await page.keyboard.press("Enter");
  await expectStep(page, 3);
  await tabTo(page, page.getByRole("checkbox", { name: "Starters" }));
  await page.keyboard.press("Space");
  await expectCuisines(page, ["Pizza", "Burger", "Pasta", "Starters"]);
  await tabTo(page, button(page, "Next"));
  await page.keyboard.press("Enter");
  await expectStep(page, 4);
  await tabTo(page, page.getByRole("radio", { name: "Yes, offer pickup" }));
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "No, pickup not available" })).toBeChecked();
  await tabTo(page, button(page, "Save & Continue"));
  await page.keyboard.press("Enter");
  await expectStep(page, 5);
  await tabTo(page, page.getByRole("switch"));
  await page.keyboard.press("Space");
  await expect(page.getByRole("switch")).toBeChecked();
  for (const step of [5, 6, 7, 8]) {
    await expectStep(page, step);
    await tabTo(page, button(page, "Next"));
    await page.keyboard.press("Enter");
  }
  for (const step of [9, 10]) {
    await expectStep(page, step);
    await tabTo(page, button(page, "Save & Continue"));
    await page.keyboard.press("Enter");
  }
  await expectStep(page, 11);
  await tabTo(page, page.getByRole("link", { name: "Add Menu Item" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(MENU_ITEM);
});

for (const [index, { path, progress, count }] of steps.entries()) {
  test.describe(path, () => {
    test("shell shows this step", async ({ page }) => {
      await open(page, path);
      const isWebsite = path === WEBSITE;
      await expect(page.getByText(count, { exact: true })).toBeVisible();
      await expect(page.getByText(`${progress}%`, { exact: true })).toBeVisible();
      await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", String(progress));
      await expect(page.getByText("First-Time Wizard")).toHaveCount(isWebsite || path === PAYMENT ? 1 : 0);
      await expect(page.getByText("Storefront Preview")).toHaveCount(isWebsite ? 1 : 0);
      await expect(stepsNav(page).getByText("Payments", { exact: true })).toHaveCount([PROFILE, LOCATION, PICKUP, PAYMENT, MENU].includes(path) ? 1 : 0);

      for (const i of steps.keys()) {
        const link = stepLink(page, i);
        if (!startsOpen(path, groupOf(i))) {
          await expect(link).toHaveCount(0);
          continue;
        }
        await expect(link).toHaveAttribute("href", steps[i].path);
        if (i === index) await expect(link).toHaveAttribute("aria-current", "step");
        else await expect(link).not.toHaveAttribute("aria-current");
        if (i < index) await expect(link).toHaveAccessibleName(/completed/i);
        else await expect(link).not.toHaveAccessibleName(/completed/i);
      }

      await expect(stepsNav(page).getByText("Delivery")).toHaveCount(0);

      const dead = ["Promotions and offers", "Reports", "More", "Settings", "Help and support"];
      if (isWebsite) dead.push("Storefront Preview");
      // Table reservation has its own Settings button inside main.
      const outsideMain = page.locator(":not(main *)");
      for (const name of dead) await expect(button(page, name).and(outsideMain)).toBeDisabled();
    });

    test("sidebar groups expand and collapse", async ({ page }) => {
      await open(page, path);
      const groups = [
        { title: "Restaurant basics", item: "1. Profile", expanded: startsOpen(path, 0) },
        { title: "Services & opening hours", item: "Pickup", expanded: startsOpen(path, 1) },
        { title: "Payment methods & taxes", item: "Taxation", expanded: startsOpen(path, 2) },
        { title: "Taking orders", item: "Alert call", expanded: false },
        { title: "Menu Setup", item: "Menu upload", expanded: path === MENU },
        { title: "Publishing", item: "Facebook", expanded: false },
      ];
      for (const { title, item, expanded } of groups) {
        const toggle = groupToggle(page, title);
        const content = stepsNav(page).getByRole("listitem").filter({ hasText: item });
        for (const state of [expanded, !expanded, expanded]) {
          await expect(toggle).toHaveAttribute("aria-expanded", String(state));
          await expect(content).toHaveCount(state ? 1 : 0);
          await toggle.click();
        }
      }
    });

    test("has no old brand, broken link or broken image", async ({ page, request }) => {
      await open(page, path);
      const oldBrand = /urban(?:[\W_]|&nbsp;|%20)*kitchen/i;
      expect(await (await request.get(path)).text()).not.toMatch(oldBrand);
      expect(await page.content()).not.toMatch(oldBrand);

      const hrefs = await page
        .locator("[href]")
        .evaluateAll((elements) => elements.map((element) => element.getAttribute("href")!));
      expect(hrefs.length).toBeGreaterThan(4);
      for (const href of new Set(hrefs)) {
        if (href.startsWith("#")) {
          await expect(page.locator(`[id="${href.slice(1)}"]`), href).toHaveCount(1);
          continue;
        }
        expect(href).toMatch(/^(\/|https?:)/);
        expect((await request.get(href)).status(), href).toBe(200);
      }

      const broken = await page.locator("img").evaluateAll(async (images) => {
        const failed: string[] = [];
        for (const image of images as HTMLImageElement[]) {
          image.loading = "eager";
          await image.decode().catch(() => {});
          if (!image.naturalWidth) failed.push(image.src);
        }
        return failed;
      });
      expect(broken).toEqual([]);
    });

    for (const width of [375, 320]) {
      test(`fits a ${width}px screen, also with the menu open`, async ({ page }) => {
        await page.setViewportSize({ width, height: 667 });
        await open(page, path);
        await expectNoOverflow(page, width);
        await button(page, "Setup menu").click();
        await expect(stepsNav(page)).toBeVisible();
        await expectNoOverflow(page, width);
      });
    }

    test("mobile menu opens, closes and keeps focus", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await open(page, path);
      const menu = button(page, "Setup menu");
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await expect(stepsNav(page)).toBeHidden();
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await expect(stepsNav(page)).toBeVisible();
      await menu.click();
      await expect(stepsNav(page)).toBeHidden();

      await menu.click();
      await stepLink(page, index).focus();
      await page.keyboard.press("Escape");
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await expect(stepsNav(page)).toBeHidden();
      await expect(menu).toBeFocused();

      // Another step, then that same step again.
      for (const step of [(index + 1) % 4, (index + 1) % 4]) {
        await menu.click();
        await goToStep(page, step);
        await expect(stepsNav(page)).toBeHidden();
        await expect
          .poll(() => page.evaluate(() => document.activeElement?.tagName))
          .not.toBe("BODY");
      }
    });

    test("skip link is the first Tab stop and moves focus to main", async ({ page }) => {
      await open(page, path);
      await page.keyboard.press("Tab");
      const skip = page.getByRole("link", { name: /^skip/i });
      await expect(skip).toBeFocused();
      await expect(skip).toBeInViewport();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("main")).toBeFocused();
    });
  });
}

test.describe("profile", () => {
  test.beforeEach(({ page }) => open(page, PROFILE));

  test("fields have labels and placeholders and are editable", async ({ page }) => {
    for (const name of Object.keys(profileDetails)) {
      await expect(field(page, name)).toHaveValue("");
      await expect(field(page, name)).toHaveAttribute("placeholder", /./);
      const value = name === "Contact Phone" ? "0400000000" : "a@b.co";
      await field(page, name).fill(value);
      await expect(field(page, name)).toHaveValue(value);
    }
    const timezone = page.getByRole("combobox", { name: "Timezone" });
    await timezone.selectOption("Australia/Perth");
    await expect(timezone).toHaveValue("Australia/Perth");
  });

  for (const [name, value] of [
    ["Restaurant Name", ""],
    ["Restaurant Name", "   "],
    ["Street Address", ""],
    ["Contact Phone", ""],
    ["Contact Phone", "12345"],
    ["Support Email", ""],
    ["Support Email", "not-an-email"],
  ]) {
    test(`${name} "${value}" blocks Save & Continue`, async ({ page }) => {
      const input = field(page, name);
      await fillProfile(page);
      const good = await input.inputValue();
      await input.fill(value);
      await button(page, "Save & Continue").click();
      await expect(input).toBeFocused();
      expect(await input.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(false);
      await expect(input).toHaveAccessibleDescription(/^Enter /);
      await expectStep(page, 0);
      await input.fill(good);
      await expect(input).toHaveAccessibleDescription("");
      await button(page, "Save & Continue").click();
      await expectStep(page, 1);
    });
  }

  test("an empty form shows every error at once and focuses the first field", async ({ page }) => {
    await button(page, "Save & Continue").click();
    for (const name of Object.keys(profileDetails)) {
      await expect(field(page, name)).toHaveAccessibleDescription(`Enter the ${name.toLowerCase()}.`);
    }
    await expect(field(page, "Restaurant Name")).toBeFocused();
  });

  test("the phone takes only 10 digits", async ({ page }) => {
    const phone = field(page, "Contact Phone");
    await phone.pressSequentially("+(04a) 00-0");
    await expect(phone).toHaveValue("04000");
    await phone.blur();
    await expect(phone).toHaveAccessibleDescription(/10-digit/);
    await phone.fill("+61 400 000 000");
    await expect(phone).toHaveValue("04000");
    await expect(phone).toHaveAccessibleDescription(/10-digit/);
    await phone.fill("");
    await phone.pressSequentially("04123456789");
    await expect(phone).toHaveValue("0412345678");
    await phone.blur();
    await expect(phone).toHaveAccessibleDescription("");
  });

  test("a wrong email is reported on leaving the field", async ({ page }) => {
    const email = field(page, "Support Email");
    await email.fill("chef@");
    await expect(email).toHaveAccessibleDescription("");
    await email.blur();
    await expect(email).toHaveAccessibleDescription(/valid email/);
  });

  for (const { upload, change, preview, other, file } of [
    { upload: "Upload new logo", change: "Change logo", preview: "Logo preview", other: "Hero banner preview", file: "public/icons/logo-mark.svg" },
    { upload: "Upload banner", change: "Change Banner", preview: "Hero banner preview", other: "Logo preview", file: "public/cuisines/pizza.jpg" },
  ]) {
    test(`${upload} previews only its own image, can change it and rejects other files`, async ({ page }) => {
      const input = page.getByLabel(change);
      const image = page.getByRole("img", { name: preview });
      const alert = page.getByRole("alert").filter({ hasText: /choose/i });

      await expect(image).toHaveCount(0);
      await page.getByLabel(upload).setInputFiles(file);
      await expect(image).toHaveAttribute("src", /^blob:/);
      await expect(page.getByLabel(upload)).toHaveCount(0);
      await expect(page.getByRole("img", { name: other })).toHaveCount(0);
      await expect(alert).toHaveCount(0);

      for (const [name, mimeType] of [["notes.txt", "text/plain"], ["fake.png", "image/png"]]) {
        const src = await image.getAttribute("src");
        await input.setInputFiles({ name, mimeType, buffer: Buffer.from("not an image") });
        await expect(alert).toBeVisible();
        await expect(image).toHaveAttribute("src", src!);
        await input.setInputFiles(file);
        await expect(alert).toHaveCount(0);
        await expect(image).not.toHaveAttribute("src", src!);
      }
    });
  }
});

test.describe("location", () => {
  test.beforeEach(({ page }) => open(page, LOCATION));

  test("zooms between limits", async ({ page }) => {
    const zoomIn = button(page, "Zoom in");
    const zoomOut = button(page, "Zoom out");
    const width = async () => (await box(map(page))).width;
    for (const [zoom, other, direction] of [[zoomIn, zoomOut, 1], [zoomOut, zoomIn, -1]] as const) {
      let clicks = 0;
      while (await zoom.isEnabled()) {
        expect(++clicks, "zoom has a limit").toBeLessThan(30);
        const before = await width();
        await zoom.click();
        await expect.poll(async () => ((await width()) - before) * direction).toBeGreaterThan(1);
      }
      expect(clicks).toBeGreaterThan(0);
      await expect(other).toBeEnabled();
    }
  });

  test("switches between Map and Satellite", async ({ page }) => {
    const artwork = page.getByRole("main").locator('img[src*="map"]');
    const filter = () => artwork.evaluate((element) => getComputedStyle(element).filter);
    const plain = await filter();
    await expect(button(page, "Map")).toHaveAttribute("aria-pressed", "true");
    await button(page, "Satellite").click();
    await expect(button(page, "Satellite")).toHaveAttribute("aria-pressed", "true");
    await expect(button(page, "Map")).toHaveAttribute("aria-pressed", "false");
    await expect.poll(filter).not.toBe(plain);
    await button(page, "Map").click();
    await expect(button(page, "Map")).toHaveAttribute("aria-pressed", "true");
    await expect.poll(filter).toBe(plain);
  });

  test("pin follows the mouse, stays on the map, and re-centre resets it", async ({ page }) => {
    const start = await box(pin(page));
    const startMap = await box(map(page));
    await drag(page, pin(page), 120, 40);
    await expectAt(pin(page), start.x + 120, start.y + 40);
    await page.mouse.move(start.x, start.y); // released, so it must not follow any more
    await expectAt(pin(page), start.x + 120, start.y + 40);

    await drag(page, pin(page), 2000, 2000);
    const main = await box(page.getByRole("main"));
    const far = await box(pin(page));
    expect(far.x + far.width / 2).toBeLessThanOrEqual(main.x + main.width);
    expect(far.y + far.height).toBeLessThanOrEqual(main.y + main.height);

    await button(page, "Zoom in").click();
    await button(page, /^Re-centre/).click();
    await expectAt(pin(page), start.x, start.y);
    await expectAt(map(page), startMap.x, startMap.y);
    expect((await box(map(page))).width).toBeCloseTo(startMap.width, 0);
  });

  test("pin moves with the arrow keys", async ({ page }) => {
    await pin(page).focus();
    for (const [key, dx, dy] of [["ArrowRight", 1, 0], ["ArrowDown", 0, 1], ["ArrowLeft", -1, 0], ["ArrowUp", 0, -1]] as const) {
      const before = await box(pin(page));
      await page.keyboard.press(key);
      await expect
        .poll(async () => {
          const now = await box(pin(page));
          return [now.x - before.x, now.y - before.y].map((d) => (Math.abs(d) < 0.5 ? 0 : Math.sign(d)));
        }, key)
        .toEqual([dx, dy]);
    }
  });

  test("address can be saved, not blanked, and discarded", async ({ page }) => {
    const change = page.getByRole("button", { name: /change your restaurant address/i });
    const input = field(page, "Restaurant address");
    const shown = (text: string) => page.getByRole("main").getByText(text, { exact: true });
    await change.click();
    await input.fill("1 Test Street, Melbourne");
    await button(page, "Save").click();
    await expect(input).toHaveCount(0);
    await expect(shown("1 Test Street, Melbourne")).toBeVisible();

    await change.click();
    await expect(input).toHaveValue("1 Test Street, Melbourne");
    for (const blank of ["", "   "]) {
      await input.fill(blank);
      await button(page, "Save").click();
      await expect(input).toBeVisible();
      await expect(shown("1 Test Street, Melbourne")).toBeVisible();
    }
    await input.fill("Discard me");
    await button(page, "Cancel").click();
    await expect(input).toHaveCount(0);
    await expect(shown("1 Test Street, Melbourne")).toBeVisible();

    await change.click();
    await input.fill("Discard me too");
    await page.keyboard.press("Escape");
    await expect(input).toHaveCount(0);
    await expect(shown("1 Test Street, Melbourne")).toBeVisible();
    await expect(page.getByText(/discard me/i)).toHaveCount(0);
  });
});

test("Next saves an open address edit, and a blank one blocks it", async ({ page }) => {
  await open(page, LOCATION);
  const input = field(page, "Restaurant address");
  const next = page.getByRole("link", { name: "Next", exact: true });
  await page.getByRole("button", { name: /change your restaurant address/i }).click();
  for (const blank of ["", "   "]) {
    await input.fill(blank);
    await next.click();
    await expect(input).toBeFocused();
    expect(await input.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(false);
    await expectStep(page, 1);
  }

  await input.fill("  7 Unsaved Street  ");
  await next.click();
  await expectStep(page, 2);
  for (const step of [3, 0, 2, 1]) await goToStep(page, step);
  await expect(input).toHaveCount(0);
  await expect(page.getByRole("main").getByText("7 Unsaved Street", { exact: true })).toBeVisible();
  // getByText ignores outer spaces, but the editor shows the stored value as it is.
  await page.getByRole("button", { name: /change your restaurant address/i }).click();
  await expect(input).toHaveValue("7 Unsaved Street");
});

test("leaving with the Add dialog open closes it", async ({ page }) => {
  await open(page, WEBSITE);
  await button(page, "Next").click();
  await expectStep(page, 3);
  const dialog = page.getByRole("dialog");
  await button(page, "Add Cuisine Category").click();
  await expect(dialog).toBeVisible();
  await page.goBack();
  await expectStep(page, 2);
  await page.goForward();
  await expectStep(page, 3);
  await expect(dialog).toHaveCount(0);
  await button(page, "Remove Pizza").click(); // an open modal would block the page
  await expectCuisines(page, ["Burger", "Pasta"]);
});

test.describe("website", () => {
  test.beforeEach(({ page }) => open(page, WEBSITE));

  test("domain is asked only for Yes and kept through No", async ({ page }) => {
    const domain = field(page, /domain/i);
    await expect(page.getByRole("radio", { name: "Yes" })).toBeChecked();
    await expect(domain).toHaveValue("yourorderjet.com.au");
    await domain.fill("example.co.uk");
    await clickLabel(page.getByRole("radio", { name: "No" }));
    await expect(domain).toHaveCount(0);
    await clickLabel(page.getByRole("radio", { name: "Yes" }));
    await expect(domain).toHaveValue("example.co.uk");
    await button(page, "Next").click();
    await expectStep(page, 3);
  });

  test("invalid domains block Next, and No continues without one", async ({ page }) => {
    const domain = field(page, /domain/i);
    for (const value of ["", "nodot", "has space.com", "-bad.com", "bad..com"]) {
      await domain.fill(value);
      await button(page, "Next").click();
      await expect(domain).toBeFocused();
      expect(
        await domain.evaluate((element: HTMLInputElement) => element.validity.valid),
        `"${value}" is invalid`,
      ).toBe(false);
      await expectStep(page, 2);
    }
    await clickLabel(page.getByRole("radio", { name: "No" }));
    await button(page, "Next").click();
    await expectStep(page, 3);
  });
});

test.describe("cuisine", () => {
  test.beforeEach(({ page }) => open(page, CUISINE));

  test("selection list, checkboxes and count stay in sync", async ({ page }) => {
    await expectCuisines(page, ["Pizza", "Burger", "Pasta"]);
    await clickLabel(page.getByRole("checkbox", { name: "Italian" }));
    await expectCuisines(page, ["Pizza", "Burger", "Pasta", "Italian"]);
    await clickLabel(page.getByRole("checkbox", { name: "Pizza" }));
    await expectCuisines(page, ["Burger", "Pasta", "Italian"]);
    await button(page, "Remove Burger").click();
    await expectCuisines(page, ["Pasta", "Italian"]);
    await button(page, "Remove Pasta").click();
    await button(page, "Remove Italian").click();
    await expectCuisines(page, []);
  });

  test("Show more reveals extra cuisines and Show less hides them", async ({ page }) => {
    const options = page.getByRole("checkbox");
    const initial = await options.count();
    await button(page, "Show more").click();
    await expect(button(page, "Show less")).toHaveAttribute("aria-expanded", "true");
    expect(await options.count()).toBeGreaterThan(initial);
    await clickLabel(options.last());
    await expect(page.getByText("4 selected", { exact: true })).toBeVisible();
    await button(page, "Show less").click();
    await expect(button(page, "Show more")).toHaveAttribute("aria-expanded", "false");
    await expect(options).toHaveCount(initial);
    await expect(page.getByText("4 selected", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /^Remove / })).toHaveCount(4);
  });

  test("Add Cuisine Category adds a name once and rejects blanks", async ({ page }) => {
    const dialog = page.getByRole("dialog");
    const name = dialog.getByRole("textbox");
    const add = dialog.getByRole("button", { name: "Add", exact: true });
    await button(page, "Add Cuisine Category").click();
    // The last one is only listed after Show more.
    for (const bad of ["", "   ", "Pizza", " pIZZa ", "indian"]) {
      await name.fill(bad);
      await add.click();
      // Either the browser's own validation bubble or the form's message explains the rejection.
      await expect
        .poll(async () =>
          (await name.evaluate((element: HTMLInputElement) => element.validationMessage)) ||
          (await dialog.getByRole("alert").textContent()),
        )
        .not.toBe("");
      await expect(dialog).toBeVisible();
    }
    await name.fill("Discarded");
    await dialog.getByRole("button", { name: "Cancel" }).click();
    await expect(dialog).toHaveCount(0);
    await expectCuisines(page, ["Pizza", "Burger", "Pasta"]);

    await button(page, "Add Cuisine Category").click();
    await expect(name).toHaveValue("");
    await expect(dialog.getByRole("alert")).toHaveText("");
    await name.fill("Sushi");
    await name.press("Enter");
    await expect(dialog).toHaveCount(0);
    await expectCuisines(page, ["Pizza", "Burger", "Pasta", "Sushi"]);

    await button(page, "Add Cuisine Category").click();
    await name.fill("sushi");
    await add.click();
    await expect(dialog.getByRole("alert")).not.toBeEmpty();
  });
});

test.describe("pickup", () => {
  test.beforeEach(({ page }) => open(page, PICKUP));

  test("No hides the pickup details and Yes brings them back unchanged", async ({ page }) => {
    const status = page.getByRole("status");
    const instructions = field(page, "Pickup Instructions for Customers");
    await expect(status).toHaveText("Pickup enabled");
    await instructions.fill("Ring the bell");
    await clickLabel(page.getByRole("radio", { name: "No, pickup not available" }));
    await expect(status).toHaveText("Pickup disabled");
    await expect(instructions).toHaveCount(0);
    await clickLabel(page.getByRole("radio", { name: "Yes, offer pickup" }));
    await expect(instructions).toHaveValue("Ring the bell");
  });

  test("needs a handoff option only while pickup is offered", async ({ page }) => {
    const counter = page.getByRole("checkbox", { name: "Counter" });
    const curbside = page.getByRole("checkbox", { name: "Curbside" });
    const error = page.getByRole("main").getByRole("alert");
    await expect(counter).toBeChecked();
    await expect(curbside).not.toBeChecked();

    await clickLabel(counter);
    await button(page, "Save & Continue").click();
    await expect(error).toHaveText("Choose at least one handoff option.");
    await expect(counter).toBeFocused();
    await expectStep(page, 4);
    await clickLabel(curbside);
    await expect(error).toBeEmpty();

    await clickLabel(curbside);
    await clickLabel(page.getByRole("radio", { name: "No, pickup not available" }));
    await button(page, "Save & Continue").click();
    await expectStep(page, 5);
  });
});

// Pickup stays mounted while hidden, so this also catches it keeping the old address.
test("Pickup shows the address saved on Location", async ({ page }) => {
  await open(page, PICKUP);
  const location = page.getByRole("heading", { name: /^Pickup Location/ });
  await expect(location).toContainText("116 Parkes Road");
  await goToStep(page, 1);
  await page.getByRole("button", { name: /change your restaurant address/i }).click();
  await field(page, "Restaurant address").fill("5 Moved Lane");
  await button(page, "Save").click();
  await goToStep(page, 4);
  await expect(location).toHaveText("Pickup Location: 5 Moved Lane");
});

test("pickup and table edits survive moving between steps", async ({ page }) => {
  await open(page, PICKUP);
  await page.getByRole("combobox", { name: "Estimated Prep Time" }).selectOption("30 – 45 mins");
  await clickLabel(page.getByRole("checkbox", { name: "Curbside" }));
  await button(page, "Save & Continue").click();
  await expectStep(page, 5);
  await page.getByRole("spinbutton", { name: "Maximum guests:" }).fill("12");
  await clickLabel(page.getByRole("switch"));
  // Enough other screens for Next to unmount both.
  for (const step of [0, 1, 2, 3]) await goToStep(page, step);
  await button(page, "Next").click();
  await expectStep(page, 4);
  await expect(page.getByRole("combobox", { name: "Estimated Prep Time" })).toHaveValue("30 – 45 mins");
  await expect(page.getByRole("checkbox", { name: "Curbside" })).toBeChecked();
  await button(page, "Save & Continue").click();
  await expect(page.getByRole("spinbutton", { name: "Maximum guests:" })).toHaveValue("12");
  await expect(page.getByRole("switch")).toBeChecked();
});

test.describe("table reservation", () => {
  test.beforeEach(({ page }) => open(page, TABLES));
  const settingsToggle = (page: Page) => page.getByRole("main").getByRole("button", { name: "Settings" });
  const number = (page: Page, name: string) => page.getByRole("spinbutton", { name });

  test("No hides the settings and needs nothing else", async ({ page }) => {
    await number(page, "Minimum guests:").fill("");
    await clickLabel(page.getByRole("radio", { name: "No" }));
    await expect(settingsToggle(page)).toHaveCount(0);
    await button(page, "Next").click();
    await expectStep(page, 6);
  });

  for (const [name, value] of [
    ["Minimum guests:", "0"],
    ["Maximum guests:", "1"], // below the minimum of 2
    ["Minimum time in advance:", "11521"], // over the maximum of 8 days
    ["Maximum time in advance:", "0"],
    ["When guests are late, hold table for:", ""],
    ["Minimum guests:", "2.5"],
  ]) {
    test(`${name} "${value}" blocks Next, also with Settings closed`, async ({ page }) => {
      await number(page, name).fill(value);
      const settings = settingsToggle(page);
      await settings.click();
      await expect(settings).toHaveAttribute("aria-expanded", "false");
      await expect(number(page, name)).toHaveCount(0);
      await button(page, "Next").click();
      await expect(settings).toHaveAttribute("aria-expanded", "true");
      await expect(number(page, name)).toBeFocused();
      await expectStep(page, 5);
    });
  }
});

test("every button shows the pointer cursor", async ({ page }) => {
  for (const path of [...steps.map((step) => step.path), MENU_ITEM]) {
    await open(page, path);
    const cursors = await page
      .locator("button")
      .evaluateAll((buttons) => buttons.map((b) => [b.ariaLabel ?? b.textContent, getComputedStyle(b).cursor]));
    expect(cursors.filter(([name, cursor]) => cursor !== "pointer" && !/pin/.test(name!)), path).toEqual([]);
  }
});

test.describe("on premise", () => {
  test.beforeEach(({ page }) => open(page, PREMISE));
  const tables = (page: Page) => page.getByRole("spinbutton", { name: "Number of dine-in tables:" });
  const main = (page: Page) => page.getByRole("main");

  test("Download QR saves a PDF with one card per table", async ({ page }) => {
    await tables(page).fill("13");
    await expect(main(page)).toContainText("T-01 to T-13");
    const [download] = await Promise.all([page.waitForEvent("download"), button(page, "Download QR").click()]);
    expect(download.suggestedFilename()).toBe("table-qr-codes.pdf");
    const pdf = await readFile(await download.path(), "latin1");
    expect(pdf).toMatch(/^%PDF-1\.4/);
    expect(pdf).toContain("/Count 3 ");
    expect(pdf.match(/\(Table T-\d+\)/g)).toEqual(
      Array.from({ length: 13 }, (_, i) => `(Table T-${String(i + 1).padStart(2, "0")})`),
    );
    // Each cross-reference entry must point at its object, or strict viewers reject the file.
    const offsets = [...pdf.matchAll(/^(\d{10}) 00000 n $/gm)].map((match) => Number(match[1]));
    expect(offsets).toHaveLength(3 + 2 * 3);
    offsets.forEach((offset, i) => expect(pdf.slice(offset)).toMatch(new RegExp(`^${i + 1} 0 obj`)));
  });

  test("a wrong number of tables blocks the download and Next", async ({ page }) => {
    let downloads = 0;
    page.on("download", () => downloads++);
    for (const value of ["", "0", "501", "2.5"]) {
      await tables(page).fill(value);
      await expect(main(page)).toContainText("QR cards for your tables");
      await button(page, "Download QR").click();
      await expect(tables(page)).toBeFocused();
      await button(page, "Next").click();
      await expectStep(page, 6);
    }
    expect(downloads).toBe(0);
  });

  test("QR cards are only for QR ordering and need a website domain", async ({ page }) => {
    await clickLabel(page.getByRole("radio", { name: "Counter kiosk" }));
    await expect(button(page, "Download QR")).toHaveCount(0);
    await clickLabel(page.getByRole("radio", { name: "QR table code" }));
    await expect(button(page, "Download QR")).toBeVisible();

    await goToStep(page, 2);
    await clickLabel(page.getByRole("radio", { name: "No" }));
    await goToStep(page, 1); // the services links are listed here
    await goToStep(page, 6);
    await expect(button(page, "Download QR")).toHaveCount(0);
    await page.getByRole("link", { name: /Add a website domain/ }).click();
    await expectStep(page, 2);
  });
});

test.describe("opening hours", () => {
  test.beforeEach(({ page }) => open(page, HOURS));
  const day = (page: Page, name: string) => page.getByRole("checkbox", { name });
  const editor = (page: Page) => page.getByRole("form", { name: "Edit opening hours" });
  const special = (page: Page) => page.getByRole("form", { name: "Add special day" });
  const items = (page: Page) => page.getByRole("main").getByRole("listitem");

  test("days can get different hours or be closed", async ({ page }) => {
    for (const name of ["Saturday", "Sunday"]) await clickLabel(day(page, name));
    await expect(editor(page)).toContainText("will be marked closed");
    await editor(page).getByLabel("Opens at").fill("09:00");
    await editor(page).getByRole("button", { name: "Save" }).click();
    await expect(editor(page)).toHaveCount(0);
    await expect(button(page, "Edit hours for Monday – Friday")).toBeFocused();
    await expect(page.getByText("9:00 AM – 10:00 PM")).toBeVisible();

    await button(page, "Edit hours for Saturday – Sunday").click();
    await clickLabel(day(page, "Sunday"));
    await editor(page).getByLabel("Opens at").fill("18:00");
    await editor(page).getByLabel("Closes at").fill("02:00");
    await editor(page).getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("6:00 PM – 2:00 AM (next day)")).toBeVisible();
    await expect(button(page, "Edit hours for Sunday")).toBeVisible();
  });

  test("Next saves hours being edited, and invalid ones block it", async ({ page }) => {
    await editor(page).getByLabel("Closes at").fill("11:30");
    await button(page, "Next").click();
    await expect(editor(page).getByRole("alert")).toContainText("must differ");
    await expectStep(page, 7);
    await editor(page).getByLabel("Closes at").fill("23:00");
    await button(page, "Next").click();
    await expectStep(page, 8);
    await goToStep(page, 7);
    await expect(page.getByText("11:30 AM – 11:00 PM")).toBeVisible();
  });

  test("a special day needs free dates, and can be deleted and restored", async ({ page }) => {
    const add = special(page).getByRole("button", { name: "Add special day" });
    await add.click();
    await expect(special(page).getByRole("alert")).toContainText("Christmas Day already covers 25 Dec 2026");
    await special(page).getByLabel("Holiday or event name").selectOption("Boxing Day");
    await special(page).getByLabel("First day").fill("2026-12-26");
    await expect(special(page).getByLabel("Last day")).toHaveValue("2026-12-26");
    await special(page).getByLabel("Last day").fill("2026-12-27");
    await clickLabel(page.getByRole("radio", { name: "Opened" }));
    await special(page).getByLabel("Closes at").fill("15:00");
    await button(page, "Add notes").click();
    await special(page).getByLabel("Notes").fill("Brunch only");
    await add.click();
    await expect(special(page)).toHaveCount(0);
    await expect(items(page)).toHaveCount(3);
    await expect(items(page).nth(1)).toContainText("Boxing DayOpened 11:30 – 15:00All services26 Dec 2026 – 27 Dec 2026 · Brunch only");

    await page.getByRole("button", { name: /^Delete Christmas Day/ }).click();
    await expect(items(page)).toHaveCount(2);
    await button(page, "Undo").click();
    await expect(items(page)).toHaveCount(3);
    await expect(items(page).first()).toContainText("Closed for family holiday");
  });

  test("a last day before the first is refused", async ({ page }) => {
    await special(page).getByLabel("First day").fill("2027-01-05");
    await special(page).getByLabel("Last day").fill("2027-01-04");
    await special(page).getByRole("button", { name: "Add special day" }).click();
    await expect(items(page)).toHaveCount(2);
    await expect(special(page)).toBeVisible();
  });

  test("Pause services starts a closed day for today", async ({ page }) => {
    await page.clock.setFixedTime(new Date(2027, 1, 3, 12));
    await button(page, "Pause services").click();
    await expect(special(page).getByLabel("Event name", { exact: true })).toHaveValue("Services paused");
    await special(page).getByRole("button", { name: "Add special day" }).click();
    await expect(items(page).last()).toContainText("Services pausedClosedAll services3 Feb 2027");
  });
});

test("scheduled orders explains what happens outside opening hours", async ({ page }) => {
  await open(page, SCHEDULED);
  await button(page, "How this works outside opening hours").click();
  await expect(page.getByText(/can still place an order/)).toBeVisible();
  await clickLabel(page.getByRole("radio", { name: "No" }));
  await expect(page.getByText(/can't place orders/)).toBeVisible();
});

test("edits on every step survive moving around and are reset by a reload", async ({ page }) => {
  await open(page, PROFILE);
  // Lost on any full page load, so it proves the moves below are client navigations.
  await page.evaluate(() => Object.assign(window, { sameDocument: true }));

  await fillProfile(page);
  await page.getByRole("combobox", { name: "Timezone" }).selectOption("Australia/Perth");
  await page.getByLabel("Upload new logo").setInputFiles("public/icons/logo-mark.svg");
  await page.getByLabel("Upload banner").setInputFiles("public/cuisines/pizza.jpg");
  const images = [
    page.getByRole("img", { name: "Logo preview" }),
    page.getByRole("img", { name: "Hero banner preview" }),
  ];
  for (const image of images) await expect(image).toHaveAttribute("src", /^blob:/);
  const expectProfile = async () => {
    await expect(field(page, "Restaurant Name")).toHaveValue("Test Diner");
    await expect(field(page, "Street Address")).toHaveValue("9 Edited Road");
    await expect(field(page, "Contact Phone")).toHaveValue("0400000000");
    await expect(field(page, "Support Email")).toHaveValue("chef@test.example");
    await expect(page.getByRole("combobox", { name: "Timezone" })).toHaveValue("Australia/Perth");
    for (const image of images) {
      await expect(image).toHaveAttribute("src", /^blob:/);
      expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    }
  };
  await button(page, "Save & Continue").click();
  await expectStep(page, 1);

  const defaultPin = await box(pin(page));
  const defaultMap = await box(map(page));
  await button(page, "Satellite").click();
  await button(page, "Zoom in").click();
  await drag(page, pin(page), -90, 30);
  await page.getByRole("button", { name: /change your restaurant address/i }).click();
  await field(page, "Restaurant address").fill("5 Moved Lane");
  await button(page, "Save").click();
  await expect(page.getByText("5 Moved Lane")).toBeVisible();
  const movedPin = await box(pin(page));
  const zoomedMap = await box(map(page));
  expect(Math.abs(movedPin.x - defaultPin.x)).toBeGreaterThan(50);
  expect(zoomedMap.width).toBeGreaterThan(defaultMap.width + 1);
  const expectLocation = async () => {
    await expect(button(page, "Satellite")).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("main").getByText("5 Moved Lane")).toBeVisible();
    await expectAt(pin(page), movedPin.x, movedPin.y);
    await expectAt(map(page), zoomedMap.x, zoomedMap.y);
  };
  await page.getByRole("link", { name: "Next", exact: true }).click();
  await expectStep(page, 2);

  await field(page, /domain/i).fill("testdiner.com");
  await clickLabel(page.getByRole("radio", { name: "No" }));
  const expectWebsite = () => expect(page.getByRole("radio", { name: "No" })).toBeChecked();
  await button(page, "Next").click();
  await expectStep(page, 3);

  await button(page, "Remove Pizza").click();
  await button(page, "Add Cuisine Category").click();
  await page.getByRole("dialog").getByRole("textbox").fill("Sushi");
  await page.keyboard.press("Enter");
  await button(page, "Show more").click();
  await clickLabel(page.getByRole("checkbox", { name: "Thai" }));
  const expectCuisine = async () => {
    // Whether the list is expanded is not an edit, and Thai is only listed while it is.
    const showMore = button(page, "Show more");
    if (await showMore.isVisible()) await showMore.click();
    await expectCuisines(page, ["Burger", "Pasta", "Sushi", "Thai"]);
  };
  await expectCuisine();

  const checks = [expectProfile, expectLocation, expectWebsite, expectCuisine];
  await test.step("browser Back and Forward", async () => {
    for (const step of [2, 1, 0]) {
      await page.goBack();
      await expectStep(page, step);
      await checks[step]();
    }
    for (const step of [1, 2, 3]) {
      await page.goForward();
      await expectStep(page, step);
      await checks[step]();
    }
  });
  await test.step("sidebar links in any order", async () => {
    for (const step of [0, 2, 1, 3, 0, 1, 2, 3]) {
      await goToStep(page, step);
      await checks[step]();
    }
  });
  await goToStep(page, 2);
  await clickLabel(page.getByRole("radio", { name: "Yes" }));
  await expect(field(page, /domain/i)).toHaveValue("testdiner.com");
  expect(await page.evaluate(() => "sameDocument" in window)).toBe(true);

  await test.step("reload restores the defaults", async () => {
    await page.reload();
    await hydrated(page);
    await expect(page.getByRole("radio", { name: "Yes" })).toBeChecked();
    await expect(field(page, /domain/i)).toHaveValue("yourorderjet.com.au");
    await goToStep(page, 0);
    await expect(field(page, "Restaurant Name")).toHaveValue("");
    await expect(field(page, "Support Email")).toHaveValue("");
    for (const image of images) await expect(image).toHaveCount(0);
    await goToStep(page, 1);
    await expect(button(page, "Map")).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("5 Moved Lane")).toHaveCount(0);
    await expectAt(pin(page), defaultPin.x, defaultPin.y);
    await goToStep(page, 3);
    await expectCuisines(page, ["Pizza", "Burger", "Pasta"]);
  });
});

test.describe("taxation", () => {
  test.beforeEach(({ page }) => open(page, TAXATION));

  test("a tax group can be edited, added as default, deleted and restored", async ({ page }) => {
    const groups = page.getByRole("region", { name: "Tax Groups" });
    await button(page, "Edit Beverage GST").click();
    await expect(button(page, "Delete tax group")).toBeVisible();
    await page.getByLabel("Tax rate:").fill("12.5");
    await button(page, "Save").click();
    await expect(groups.getByText("12.5%")).toBeVisible();
    await expect(button(page, "Edit Beverage GST")).toBeFocused();

    await button(page, "Add Tax Group").click();
    await field(page, "Group name").fill("beverage gst");
    await field(page, "Applies to").fill("Cakes");
    await page.getByLabel("Tax rate:").fill("5");
    await button(page, "Save").click();
    await expect(groups.getByRole("alert")).toContainText("already exists");
    await field(page, "Group name").fill("Bakery");
    await clickLabel(page.getByRole("switch", { name: /default tax group/ }));
    await button(page, "Save").click();
    await expect(groups.getByRole("listitem").filter({ hasText: "Default" })).toContainText("Bakery");

    await button(page, "Edit Bakery").click();
    await expect(button(page, "Delete tax group")).toHaveCount(0);
    await button(page, "Edit Beverage GST").click();
    await button(page, "Delete tax group").click();
    await expect(button(page, "Edit Beverage GST")).toHaveCount(0);
    await button(page, "Undo").click();
    await expect(button(page, "Edit Beverage GST")).toBeVisible();
  });

  test("Save & Continue saves an open tax group, and a wrong one blocks it", async ({ page }) => {
    await button(page, "Edit Beverage GST").click();
    await page.getByLabel("Tax rate:").fill("101");
    await button(page, "Save & Continue").click();
    await expectStep(page, 9);
    await page.getByLabel("Tax rate:").fill("7");
    await button(page, "Save & Continue").click();
    await expectStep(page, 10);
    await goToStep(page, 9);
    await expect(page.getByText("7.0%")).toBeVisible();
  });

  test("only surcharges that are on are checked", async ({ page }) => {
    const sunday = page.getByRole("spinbutton", { name: /Sunday/ });
    await sunday.fill("");
    await button(page, "Save & Continue").click();
    await expectStep(page, 9);
    await clickLabel(page.getByRole("switch", { name: "Sunday Surcharge" }));
    await expect(sunday).toBeDisabled();
    await button(page, "Save & Continue").click();
    await expectStep(page, 10);
  });

  test("the default tax rate shows on Payment methods", async ({ page }) => {
    await button(page, "Edit Standard Food GST").click();
    await page.getByLabel("Tax rate:").fill("12.5");
    await button(page, "Save").click();
    await button(page, "Save & Continue").click();
    await expectStep(page, 10);
    await expect(page.getByText(/Taxes \(12\.5% GST\)/)).toBeVisible();
  });
});

test.describe("payment methods", () => {
  test.beforeEach(({ page }) => open(page, PAYMENT));

  test("cash needs an order type and a valid maximum only while it is on", async ({ page }) => {
    const pickup = page.getByRole("checkbox", { name: /Pickup/ });
    const maximum = field(page, "Maximum Order Amount for Cash");
    await clickLabel(pickup);
    await button(page, "Save & Continue").click();
    await expect(page.getByText(/at least one order type/)).toBeVisible();
    await expect(pickup).toBeFocused();
    await clickLabel(page.getByRole("checkbox", { name: /Dine-In/ }));
    await expect(page.getByText(/at least one order type/)).toHaveCount(0);

    await maximum.fill("lots");
    await button(page, "Save & Continue").click();
    await expect(maximum).toBeFocused();
    await expectStep(page, 10);
    await clickLabel(page.getByRole("switch", { name: "Allow Cash Payments" }));
    await expect(maximum).toHaveCount(0);
    await button(page, "Save & Continue").click();
    await expectStep(page, 11);
  });

  test("Connect with Stripe does not pretend to connect", async ({ page }) => {
    await button(page, "Connect with Stripe").click();
    await expect(page.getByText(/has not been connected/)).toBeVisible();
    await expect(page.getByText("Not Connected", { exact: true })).toBeVisible();
    await expectStep(page, 10);
  });
});

test.describe("menu item", () => {
  const listed = (page: Page) => page.getByRole("main").getByRole("listitem");
  const save = (page: Page) => button(page, "Save Item").click();

  for (const width of [375, 320]) {
    test(`fits a ${width}px screen with everything open`, async ({ page }) => {
      await page.setViewportSize({ width, height: 667 });
      await open(page, MENU_ITEM);
      await button(page, "Add or remove labels").click();
      await button(page, "Add topping").click();
      await button(page, "Add option").click();
      await expectNoOverflow(page, width);
    });
  }

  test("an item can be saved, edited, deleted and restored", async ({ page }) => {
    await open(page, MENU_ITEM);
    await field(page, "Price ($ AUD)").fill("20");
    await page.getByLabel("Change photo").setInputFiles("public/cuisines/burger.jpg");
    await expect(page.getByRole("img", { name: "Dish preview" })).toHaveAttribute("src", /^blob:/);
    await save(page);
    await expectStep(page, 11);
    await expect(listed(page)).toContainText("Smoky BBQ Beef Burger");
    await expect(listed(page)).toContainText("$20.00");

    await page.getByRole("link", { name: "Add Menu Item" }).click();
    await expect(field(page, "Item Name")).toHaveValue("");
    await page.getByRole("link", { name: "Back to Menu" }).click();
    await page.getByRole("link", { name: "Edit Smoky BBQ Beef Burger" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Edit Menu Item" })).toBeVisible();
    await field(page, "Item Name").fill("House Burger");
    await save(page);
    await expect(listed(page)).toHaveCount(1);
    await expect(listed(page)).toContainText("House Burger");

    await button(page, "Delete House Burger").click();
    await expect(listed(page)).toHaveCount(0);
    await button(page, "Undo").click();
    await expect(listed(page)).toHaveCount(1);
  });

  test("missing or wrong details block Save Item", async ({ page }) => {
    await open(page, MENU_ITEM);
    for (const [name, wrong] of [["Item Name", "  "], ["Price ($ AUD)", "abc"], ["Option 2 price", "1.234"]]) {
      const input = field(page, name);
      const before = await input.inputValue();
      await input.fill(wrong);
      await save(page);
      await expect(page).toHaveURL(MENU_ITEM);
      await expect(input).toHaveValue(wrong);
      await input.fill(before);
    }
    await save(page);
    await expectStep(page, 11);
  });

  test("toppings, options, groups and labels can be changed", async ({ page }) => {
    await open(page, MENU_ITEM);
    await button(page, "Remove Fried Egg").click();
    await expect(button(page, "Remove Fried Egg")).toHaveCount(0);
    await button(page, "Add topping").click();
    await field(page, "Topping name").fill("crispy bacon");
    await field(page, "Extra price").fill("3");
    await page.keyboard.press("Enter");
    await expect(page.getByText("crispy bacon is already in the list.")).toBeVisible();
    await field(page, "Topping name").fill("Pickles");
    // Saving also keeps a topping that is still being typed.
    await button(page, "Add option").click();
    await expect(field(page, "Option 4 name")).toBeFocused();
    await page.keyboard.type("Large");
    await field(page, "Option 4 price").fill("5");
    await button(page, "Remove Double Cheese").click();
    await page.getByRole("combobox", { name: "Link group" }).selectOption("Sauces & Dips");
    await button(page, "Unlink Burger Extras & Toppings").click();
    await button(page, "Add or remove labels").click();
    await page.getByRole("checkbox", { name: "Egg" }).check();
    await page.getByRole("checkbox", { name: "Halal" }).uncheck();
    await save(page);
    await page.getByRole("link", { name: /^Edit Smoky/ }).click();

    await expect(page.getByText("Pickles", { exact: true })).toBeVisible();
    await expect(page.getByText("+$3.00")).toBeVisible();
    await expect(field(page, "Option 3 name")).toHaveValue("Large");
    await expect(field(page, "Option 3 price")).toHaveValue("$5.00");
    await expect(button(page, "Unlink Sauces & Dips")).toBeVisible();
    await expect(button(page, "Unlink Burger Extras & Toppings")).toHaveCount(0);
    await expect(page.getByRole("list", { name: "Dietary & Allergens" })).toHaveText("DairyGlutenEgg");
  });

  test("Discard clears the form and can be undone", async ({ page }) => {
    await open(page, MENU_ITEM);
    await button(page, "Discard").click();
    await expect(field(page, "Item Name")).toHaveValue("");
    await button(page, "Undo").click();
    await expect(field(page, "Item Name")).toHaveValue("Smoky BBQ Beef Burger");
  });

  test("Add Category adds and selects a new category", async ({ page }) => {
    await open(page, MENU_ITEM);
    await button(page, "Add Category").click();
    await field(page, "Category name").fill("drinks");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog").getByRole("alert")).toContainText("Drinks is already in the list.");
    await field(page, "Category name").fill("Desserts");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("combobox", { name: "Category" })).toHaveValue("Desserts");
  });
});
