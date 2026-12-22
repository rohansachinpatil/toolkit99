import JSZip from "jszip";
import { check } from "./compute";
export const canvas = (w, h) => {
  check(
    w >= 1 && h >= 1 && w <= 16000 && h <= 16000 && w * h <= 36000000,
    "Use dimensions between 1 and 16,000 px, up to 36 megapixels.",
  );
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
export const encode = (el, type = "png", q = 0.92) =>
  new Promise((res, rej) =>
    el.toBlob(
      (b) => (b ? res(b) : rej(Error("Could not encode image"))),
      "image/" + type,
      q,
    ),
  );
export const zipped = async (zip, name) => ({
  blob: await zip.generateAsync({ type: "blob" }),
  name: name + ".zip",
});
function cover(c, img, w, h, x = 0, y = 0) {
  let k = Math.max(w / img.width, h / img.height);
  c.drawImage(
    img,
    (img.width - w / k) / 2,
    (img.height - h / k) / 2,
    w / k,
    h / k,
    x,
    y,
    w,
    h,
  );
}
// Start with a quality probe. Estimate the pixel budget from its byte count.
export async function fitJPEG(source, limit, quality = 0.82, minSide = 1) {
  let el = source,
    blob = await encode(el, "jpeg", quality);
  if (blob.size <= limit) return { el, blob };
  const ratio = limit / blob.size;
  let q = Math.max(0.28, Math.min(0.65, quality * Math.sqrt(ratio)));
  const reduced = await encode(el, "jpeg", q);
  if (reduced.size <= limit) {
    if (reduced.size < limit * 0.72) {
      const sharper = await encode(el, "jpeg", (quality + q) / 2);
      if (sharper.size <= limit) return { el, blob: sharper };
    }
    return { el, blob: reduced };
  }
  blob = reduced;
  for (let round = 0; round < 4 && blob.size > limit; round++) {
    const edge = Math.max(el.width, el.height);
    if (edge <= minSide) break;
    const factor = Math.max(
      minSide / edge,
      Math.min(0.9, Math.sqrt(limit / blob.size) * 0.92),
    );
    const next = canvas(
      Math.max(1, Math.floor(el.width * factor)),
      Math.max(1, Math.floor(el.height * factor)),
    );
    const ctx = next.getContext("2d", { alpha: false });
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, next.width, next.height);
    if (el !== source) el.width = 1;
    el = next;
    blob = await encode(el, "jpeg", q);
  }
  return { el, blob };
}
export async function images(tool, p, files, progress = () => {}) {
  let i = tool.index === 54 ? 24 : tool.index,
    [x, y] = p,
    [a, b] = p.map(Number),
    f = files[0],
    img = await createImageBitmap(f),
    w = img.width,
    h = img.height,
    ext = [24, 27, 30, 38, 43, 44, 45].includes(i)
      ? "jpeg"
      : i === 29
        ? "webp"
        : "png";
  if (i === 47)
    return w + " × " + h + " px · " + f.type + " · " + f.size + " bytes";
  if (i === 49)
    return new Promise((res, rej) => {
      let r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = rej;
      r.readAsDataURL(f);
    });

  if (i === 46) {
    let zip = new JSZip();
    for (let n of [16, 32, 48, 64, 128, 180, 192, 512]) {
      let el = canvas(n, n);
      cover(el.getContext("2d"), img, n, n);
      zip.file("icon-" + n + ".png", await encode(el));
    }
    return zipped(zip, "icons");
  }
  if (i === 25) [w, h] = [a, b];
  if (i === 26) {
    let [l, r] = x.split("/");
    w = Math.floor(Math.min(w, (h * l) / r));
    h = Math.round((w * r) / l);
  }
  if (i === 31 && (a === 90 || a === 270)) [w, h] = [h, w];
  if (i === 38) [w, h] = x === "Single" ? [413, 531] : [1200, 1800];
  if ([39].includes(i)) {
    check(a >= 0);
    w += 2 * a;
    h += 2 * a;
  }
  if (i === 40 && x === "Circle") w = h = Math.min(w, h);
  if (i >= 43 && i <= 45)
    [w, h] = [
      [1080, 1080],
      [1080, 1920],
      [1280, 720],
    ][i - 43];
  if (i === 50) {
    check(
      Number.isInteger(a) && a > 0 && files.length > 1,
      "Select multiple photos and a positive column count.",
    );
    w = a * 500;
    h = Math.ceil(files.length / a) * 500;
  }
  if (i === 51) {
    w *= a;
    h *= a;
  }
  let el = canvas(w, h),
    c = el.getContext("2d", { willReadFrequently: true });
  c.imageSmoothingQuality = "high";
  if (ext === "jpeg" || i === 39) {
    c.fillStyle = i === 39 ? y : "white";
    c.fillRect(0, 0, w, h);
  }
  if (i === 32)
    c.filter = x.toLowerCase() + "(" + (x === "Saturate" ? 2 : 1) + ")";
  if (i === 33) c.filter = "brightness(" + a + "%) contrast(" + b + "%)";
  if (i === 34) c.filter = "blur(" + a + "px)";
  if (i === 31) {
    c.translate(w / 2, h / 2);
    if (a) c.rotate((a * Math.PI) / 180);
    else c.scale(x === "Horizontal" ? -1 : 1, x === "Vertical" ? -1 : 1);
    c.drawImage(img, -img.width / 2, -img.height / 2);
  } else if (i === 35) {
    check(a >= 1);
    let tiny = canvas(Math.max(1, w / a), Math.max(1, h / a));
    tiny.getContext("2d").drawImage(img, 0, 0, tiny.width, tiny.height);
    c.imageSmoothingEnabled = false;
    c.drawImage(tiny, 0, 0, w, h);
  } else if (i === 38 && x !== "Single") {
    for (let j = 0; j < 6; j++)
      cover(
        c,
        img,
        413,
        531,
        140 + (j % 2) * 500,
        50 + Math.floor(j / 2) * 580,
      );
  } else if (i === 50) {
    for (let j = 0; j < files.length; j++)
      cover(
        c,
        await createImageBitmap(files[j]),
        500,
        500,
        (j % a) * 500,
        Math.floor(j / a) * 500,
      );
  } else if (i === 39) c.drawImage(img, a, a);
  else if (i === 25) c.drawImage(img, 0, 0, w, h);
  else {
    if (i === 40) {
      c.beginPath();
      c.roundRect(0, 0, w, h, x === "Circle" ? w / 2 : Math.min(w, h) * 0.18);
      c.clip();
    }
    cover(c, img, w, h);
  }
  if (i === 41 || i === 42) {
    c.fillStyle = y || "white";
    c.font = "bold " + Math.max(10, w / 14) + "px sans-serif";
    c.shadowColor = "black";
    c.shadowBlur = w / 80;
    c.globalAlpha = i === 42 ? 0.58 : 1;
    c.textAlign = "center";
    c.fillText(x, w / 2, h * (i === 42 ? 0.5 : 0.88), w * 0.9);
  }
  if ([36, 37, 48, 52, 53].includes(i)) {
    let frame = c.getImageData(0, 0, w, h),
      data = frame.data,
      copy = i === 36 ? data.slice() : null,
      map = new Map();
    for (
      let j = 0;
      j < data.length;
      j += i === 48 ? 4 * Math.max(1, Math.floor((w * h) / 50000)) : 4
    ) {
      if (i === 52 || i === 53) {
        let dark =
          data[j] * 0.299 + data[j + 1] * 0.587 + data[j + 2] * 0.114 < a;
        data[j] = data[j + 1] = data[j + 2] = dark ? 0 : 255;
        if (i === 52 && !dark) data[j + 3] = 0;
      }
      if (i === 37 && Math.min(data[j], data[j + 1], data[j + 2]) >= a)
        data[j + 3] = 0;
      if (
        i === 36 &&
        j >= 4 * w &&
        j < data.length - 4 * w &&
        j % (4 * w) > 0 &&
        j % (4 * w) < 4 * (w - 1)
      )
        for (let k = j; k < j + 3; k++)
          data[k] =
            5 * copy[k] -
            copy[k - 4] -
            copy[k + 4] -
            copy[k - w * 4] -
            copy[k + w * 4];
      if (i === 48 && data[j + 3]) {
        let key =
          "#" +
          Array.from(data.slice(j, j + 3), (v) =>
            (v & 248).toString(16).padStart(2, "0"),
          ).join("");
        map.set(key, (map.get(key) || 0) + 1);
      }
    }
    if (i === 48)
      return [...map]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map((v) => v[0])
        .join("\n");
    c.putImageData(frame, 0, 0);
  }
  let blob;
  if (i === 24) {
    check(a > 0);
    progress("Optimising photo…");
    ({ el, blob } = await fitJPEG(el, a * 1000));
  } else blob = await encode(el, ext);
  return {
    preview: [24, 32, 33, 34, 35, 36, 37, 52, 53].includes(i)
      ? [f, blob]
      : null,
    blob,
    name: tool.id + "." + (ext === "jpeg" ? "jpg" : ext),
    note:
      el.width +
      " × " +
      el.height +
      " px" +
      (i === 24 && blob.size > a * 1000 ? " · Above target" : ""),
  };
}
