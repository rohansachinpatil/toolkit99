import { chromium } from "playwright";
import { tools } from "./catalog.js";
import { PDFDocument } from "pdf-lib";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" }),
  page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 960 },
  });
page.setDefaultTimeout(12500);
page.on("pageerror", (e) => console.error("PAGE", e.message));
let base = "http://localhost:4179/";
await page.goto(base);
await page.locator(".hero").waitFor();
const pdf = await PDFDocument.create();
pdf.addPage().drawText("Toolkit sample", { x: 40, y: 600 });
pdf.addPage().drawText("Second page", { x: 40, y: 680 });
const doc = {
  name: "sample.pdf",
  mimeType: "application/pdf",
  buffer: Buffer.from(await pdf.save()),
};
const pic = {
  name: "image.png",
  mimeType: "image/png",
  buffer: Buffer.from(
    await page.evaluate(() => {
      let c = document.createElement("canvas");
      c.width = 300;
      c.height = 200;
      let ctx = c.getContext("2d");
      ctx.fillStyle = "red";
      ctx.fillRect(0, 0, 300, 200);
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, 70, 80);
      return c.toDataURL().split(",")[1];
    }),
    "base64",
  ),
};
const inputs = {
  64: '{"x":1}',
  65: '{"x":1}',
  66: '[{"x":1}]',
  67: "name,n\ntest,1",
  71: "aGVsbG8=",
  78: "01000001",
  80: "4142",
  84: "test@example.com",
  85: "https://example.org",
};
let passed = [];
try {
  for (let t of tools) {
    if (process.argv[2] && !process.argv.slice(2).includes(String(t.index)))
      continue;
    let i = t.index;
    try {
      await page.goto(base + t.id + "/");
      await page.getByRole("heading", { name: t.name, exact: true }).waitFor();
      if (i < 55) {
        let file = i === 9 || i === 10 || i >= 24 ? pic : doc;
        await page
          .locator("input[type=file]")
          .setInputFiles(
            [0, 50].includes(i)
              ? [file, { ...file, name: "two." + file.name.split(".")[1] }]
              : file,
          );
        if (i === 14) {
          await page.locator(".pad svg").scrollIntoViewIfNeeded();
          await page.waitForTimeout(350);
          let rect = await page.locator(".pad svg").boundingBox();
          await page.mouse.move(rect.x + 10, rect.y + 20);
          await page.mouse.down();
          await page.mouse.move(rect.x + 100, rect.y + 70, { steps: 5 });
          await page.mouse.up();
        }
      } else if (await page.locator("textarea").count())
        await page
          .locator("textarea")
          .first()
          .fill(inputs[i] || "hello there\nhello");
      if (i === 86 || i === 87)
        await page
          .locator(".fields input")
          .first()
          .fill(i === 86 ? "15555550123" : "sample@example.org");
      await page.locator(".run").click();
      await page
        .locator("#result,[role=alert]")
        .first()
        .waitFor({ timeout: 12000 });
      if (await page.locator("[role=alert]").count())
        throw Error(await page.locator("[role=alert]").first().innerText());
      let output = (await page.locator("#result").innerText()).slice(0, 140);
      if (i === 0) {
        const bytes = await page.evaluate(async () =>
          Array.from(
            new Uint8Array(
              await (
                await fetch(document.querySelector("#result a").href)
              ).arrayBuffer(),
            ),
          ),
        );
        if (
          (await PDFDocument.load(Uint8Array.from(bytes))).getPageCount() !== 4
        )
          throw Error("merge");
      }
      if (
        i === 81 &&
        !(await page.locator("audio").evaluate(async (a) => {
          if (a.readyState < 1) await new Promise((r) => setTimeout(r, 600));
          return a.duration > 0;
        }))
      )
        throw Error("Bad audio");
      if (i === 11 && !output.includes("Toolkit")) throw Error(output);
      passed.push([i, t.name, output]);
    } catch (e) {
      console.log("FAIL", i, e.message.slice(0, 150));
    }
    if (i % 20 === 0) console.log("through", i);
  }
  console.log(passed.length, "success");
  fs.writeFileSync("../results.json", JSON.stringify(passed));
  await page.goto(base + "#transfer");
  await page.locator("#transfer input[type=file]").setInputFiles(pic);
  await page.getByText("Upload & get code").click();
  const code = (await page.locator(".code").innerText()).slice(0, 6);
  await page.getByText("Receive with code").click();
  await page.getByLabel("Six-digit code").fill(code);
  await page.getByText("Get my file").click();
  await page.locator("#transfer a[download]").waitFor();
  console.log(
    "transfer",
    await page.evaluate(async (code) => {
      return (
        await fetch("/api/receive", {
          method: "POST",
          headers: { "x-toolkit": "file" },
          body: code,
        })
      ).status;
    }, code),
  );
} finally {
  await browser.close();
}
