import { PDFDocument as PDF, degrees, rgb, PageSizes } from "pdf-lib";
import { check } from "./compute";
import { canvas, encode, zipped, fitJPEG } from "./images";
import JSZip from "jszip";
const load = (f) => f.arrayBuffer().then((bytes) => PDF.load(bytes));
const save = async (doc) =>
  new Blob([await doc.save()], { type: "application/pdf" });

export async function warmPDF() {
  const [pdf, worker] = await Promise.all([
    import("pdfjs-dist"),
    import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
  ]);
  pdf.GlobalWorkerOptions.workerSrc = worker.default;
  return pdf;
}
async function render(f, i, budget, mode, progress) {
  const pdf = await warmPDF();
  const doc = await pdf.getDocument({
    data: await f.arrayBuffer(),
    isEvalSupported: false,
  }).promise;
  try {
    const out = await PDF.create(),
      zip = new JSZip(),
      txt = [];
    const small = mode === "Smallest";
    // Keep a little room for page dictionaries and the final cross-reference table.
    let available = budget - 1500 - 660 * doc.numPages;
    for (let j = 1; j <= doc.numPages; j++) {
      progress("Page " + j + " of " + doc.numPages);
      const page = await doc.getPage(j);
      try {
        if (i === 11) {
          const content = await page.getTextContent();
          txt.push(
            content.items
              .map((it) => (it.str || "") + (it.hasEOL ? "\n" : " "))
              .join(""),
          );
          continue;
        }
        const { width: w, height: h } = page.getViewport({ scale: 1 });
        const allowance = Math.max(2500, available / (doc.numPages - j + 1));
        const scale =
          i === 6
            ? Math.min(
                2400 / Math.max(w, h),
                Math.sqrt(
                  Math.max(180000, allowance * (small ? 13 : 26)) / (w * h),
                ),
              )
            : Math.min(3200 / Math.max(w, h), 2);
        const viewport = page.getViewport({ scale }),
          el = canvas(viewport.width, viewport.height);
        const ctx = el.getContext("2d", { alpha: false });
        await page.render({ canvasContext: ctx, viewport }).promise;
        if (i === 6) {
          const { blob } = await fitJPEG(
            el,
            allowance,
            small ? 0.52 : 0.74,
            Math.min(420, Math.max(el.width, el.height)),
          );
          available -= blob.size;
          const image = await out.embedJpg(await blob.arrayBuffer());
          out.addPage([w, h]).drawImage(image, { width: w, height: h });
        } else {
          const jpg = i === 7;
          zip.file(
            "page-" + j + (jpg ? ".jpg" : ".png"),
            await encode(el, jpg ? "jpeg" : "png"),
          );
        }
        el.width = 1;
      } finally {
        page.cleanup();
      }
    }
    progress("Finishing…");
    if (i === 11) return txt.join("\n\n").trim() || "No selectable text found.";
    if (i === 7 || i === 8) return zipped(zip, "pages");
    return save(out);
  } finally {
    await doc.destroy();
  }
}
function selection(s, n) {
  let arr = [];
  for (let t of s.trim().split(/[,\s]+/)) {
    let [a, b = a] = t.split("-").map(Number);
    check(
      /^\d+(-\d+)?$/.test(t) &&
        a >= 1 &&
        b >= a &&
        b <= n &&
        arr.length + b - a < 5000,
      "Enter valid pages, for example 1 or 1-3.",
    );
    for (let k = a; k <= b; k++) arr.push(k - 1);
  }
  return arr;
}
export async function pdfTool(tool, p, files, signature, progress = () => {}) {
  let i = tool.index,
    [f] = files,
    [x, y, z] = p,
    [a, b, c, d] = p.map(Number),
    out = await PDF.create(),
    blob;
  const budget = Math.ceil(a * 1000) - 1;
  if (i === 6) {
    check(a > 0 && Number.isFinite(a));
    if (f.size <= budget) {
      await load(f);
      return {
        blob: f,
        name: f.name,
        note:
          "Already under target · " + f.size.toLocaleString("en-US") + " bytes",
      };
    }
    progress("Opening PDF…");
  }
  if ([7, 8, 11].includes(i) || (i === 6 && y !== "Keep text")) {
    let result = await render(f, i, budget, y, progress);
    if (!(result instanceof Blob)) return result;
    blob = result;
  } else if (i === 0) {
    check(files.length >= 2, "Choose at least two PDFs.");
    for (let file of files) {
      let src = await load(file);
      for (let page of await out.copyPages(src, src.getPageIndices()))
        out.addPage(page);
    }
  } else if (i === 9 || i === 10) {
    for (let file of files) {
      let pic = await createImageBitmap(file),
        el = canvas(pic.width, pic.height);
      el.getContext("2d").drawImage(pic, 0, 0);
      let img = await out.embedPng(await (await encode(el)).arrayBuffer());
      out.addPage([pic.width, pic.height]).drawImage(img);
    }
  } else {
    let src = await load(f),
      n = src.getPageCount(),
      ids = src.getPageIndices();
    if (i === 1 || i === 19 || i === 23) {
      let zip = new JSZip();
      async function pack(ids, name) {
        if (!ids.length) return;
        let doc = await PDF.create();
        for (let page of await doc.copyPages(src, ids)) doc.addPage(page);
        zip.file(name + ".pdf", await save(doc));
      }
      if (i === 1) {
        check(Number.isInteger(a) && a >= 1);
        for (let j = 0; j < n; j += a)
          await pack(ids.slice(j, j + a), "part-" + (1 + j / a));
      }
      if (i === 19) {
        await pack(
          ids.filter((j) => j % 2 === 0),
          "odd",
        );
        await pack(
          ids.filter((j) => j % 2),
          "even",
        );
      }
      if (i === 23)
        for (let j of x === "all" ? ids : selection(x, n))
          await pack([j], "page-" + (j + 1));
      return zipped(zip, "pages");
    }
    if (i === 21)
      return [
        n + " pages",
        src.getTitle(),
        src.getAuthor(),
        src.getSubject(),
        src.getCreator(),
        f.size + " bytes",
      ]
        .filter(Boolean)
        .join("\n");
    if ([2, 3, 5, 20].includes(i)) {
      if (i === 2 || i === 20) ids = selection(x, n);
      if (i === 3) {
        let skip = selection(x, n);
        ids = ids.filter((j) => !skip.includes(j));
        check(ids.length, "Leave at least one page.");
      }
      if (i === 5) ids.reverse();

      for (let page of await out.copyPages(src, ids)) out.addPage(page);
    } else {
      out = src;
      if (i === 16) {
        check(Number.isInteger(a) && a >= 0 && a <= n);
        let { width, height } = src.getPage(Math.max(0, a - 1)).getSize();
        src.insertPage(a, [width, height]);
      }
      if (i === 14) {
        check(signature, "Draw your signature first.");
        check(
          Number.isInteger(a) &&
            a >= 1 &&
            a <= n &&
            d > 0 &&
            b >= 0 &&
            c >= 0 &&
            b + d <= 100,
          "Check the page and signature position.",
        );
        let page = src.getPage(a - 1),
          img = await src.embedPng(signature),
          { width: w, height: h } = page.getSize(),
          width = (w * d) / 100,
          height = (width * img.height) / img.width;
        check(
          (c * h) / 100 + height <= h,
          "Move your signature higher or reduce the width.",
        );
        page.drawImage(img, {
          x: (w * b) / 100,
          y: h - (c * h) / 100 - height,
          width,
          height,
        });
      }
      if (i === 15) {
        src.setTitle(x);
        src.setAuthor(y);
        src.setSubject(z);
      }
      if (i === 22) src.getForm().flatten();
      for (let [j, page] of src.getPages().entries()) {
        let { width: w, height: h } = page.getSize();
        if (i === 4) page.setRotation(degrees(page.getRotation().angle + a));
        if (i === 12)
          page.drawText(String(j + a), { x: w / 2, y: 20, size: 12 });
        if (i === 13)
          page.drawText(x, {
            x: 0.16 * w,
            y: 0.32 * h,
            size: Math.min(w / 8, w / x.length),
            rotate: degrees(32),
            opacity: 0.32,
            color: rgb(0.3, 0.3, 0.3),
          });
        if (i === 17) {
          let [u, v] = PageSizes[x],
            k = Math.min(u / w, v / h);
          page.setSize(u, v);
          page.scaleContent(k, k);
          page.translateContent((u - w * k) / 2, (v - h * k) / 2);
        }
        if (i === 18) {
          check(a >= 0 && a < 50);
          page.setCropBox(
            (w * a) / 100,
            (h * a) / 100,
            w * (1 - a / 50),
            h * (1 - a / 50),
          );
        }
      }
    }
  }
  blob ??= await save(out);
  if (i === 6 && blob.size >= f.size) blob = f;
  return {
    blob,
    name: (i === 0 ? "merged" : tool.id) + ".pdf",
    note:
      i === 6
        ? blob.size.toLocaleString("en-US") +
          " bytes · " +
          (blob.size <= budget
            ? "Under target"
            : blob === f
              ? "Original retained · Above target"
              : "Above target · Try a smaller page count")
        : out.getPageCount() + (out.getPageCount() === 1 ? " page" : " pages"),
  };
}
