import { units } from "./catalog";
import { evaluate } from "./science";
import words from "number-to-words";
import QR from "qrcode";
export function check(value, msg = "Check the values and try again.") {
  if (!value) throw Error(msg);
}
const fmt = (n) => {
  check(Number.isFinite(n));
  return String(+n.toPrecision(12));
};
const percent = (n) => fmt(n) + "%";
function roman(s) {
  const table = {
    M: 1000,
    CM: 900,
    D: 500,
    CD: 400,
    C: 100,
    XC: 90,
    L: 50,
    XL: 40,
    X: 10,
    IX: 9,
    V: 5,
    IV: 4,
    I: 1,
  };
  const encode = (n) => {
    check(
      Number.isInteger(n) && n > 0 && n < 4000,
      "Use 1 to 3999 or a Roman numeral.",
    );
    let out = "";
    for (const [c, v] of Object.entries(table))
      while (n >= v) {
        out += c;
        n -= v;
      }
    return out;
  };
  if (+s) return encode(+s);
  let rem = s.toUpperCase(),
    n = 0;
  for (let [c, v] of Object.entries(table))
    while (rem.startsWith(c)) {
      n += v;
      rem = rem.slice(c.length);
    }
  check(encode(n) === s.toUpperCase());
  return n;
}
const minutes = (v) => {
  check(
    /^([01]\d|2[0-3])[0-5]\d$/.test(v),
    "Use four digits like 0930 or 1730.",
  );
  return +v.slice(0, 2) * 60 + +v.slice(2);
};
export async function compute(i, p, s = "") {
  let [x, y, z] = p,
    [a, b, c, d] = p.map(Number),
    r = b / 1200;
  const lines = s.split(/\r?\n/),
    tokens = s.trim().split(/\s+/).filter(Boolean),
    bytes = () => Array.from(new TextEncoder().encode(s));

  switch (i) {
    case 55:
      return (
        tokens.length +
        " words · " +
        [...s].length +
        " characters · " +
        lines.length +
        " lines · " +
        Math.ceil(tokens.length / 220) +
        " min read"
      );
    case 56:
      return x === "Upper"
        ? s.toUpperCase()
        : x === "Lower"
          ? s.toLowerCase()
          : s
              .toLowerCase()
              .replace(
                x === "Title" ? /\b\p{L}/gu : /(^|[.!?]\s+)\p{L}/gu,
                (t) => t.toUpperCase(),
              );
    case 57:
      return [...new Set(lines)].join("\n");
    case 58:
      return lines
        .sort((u, v) => u.localeCompare(v) * (x === "Ascending" ? 1 : -1))
        .join("\n");
    case 59:
      return tokens.join(" ");
    case 60:
      return x === "Words"
        ? tokens.reverse().join(" ")
        : [...s].reverse().join("");
    case 61:
      check(x);
      return s.split(x).join(y);
    case 62:
      return s
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "");
    case 63:
      return s.match(/[-+]?\d+(?:\.\d+)?/g)?.join("\n") || "No numbers";
    case 64:
    case 65:
      return JSON.stringify(JSON.parse(s), null, i === 64 ? 2 : 0);
    case 66:
      return (await import("marked")).marked.parse(s);
    case 67:
      return Array.from(
        new Uint8Array(
          await crypto.subtle.digest(x, new TextEncoder().encode(s)),
        ),
        (b) => b.toString(16).padStart(2, "0"),
      ).join("");
    case 68:
      return x === "Decode" ? decodeURIComponent(s) : encodeURIComponent(s);
    case 69:
      check(Number.isInteger(a));
      return s.replace(/[A-Za-z]/g, (ch) => {
        let offset = ch < "a" ? 65 : 97;
        return String.fromCharCode(
          offset +
            ((ch.charCodeAt(0) -
              offset +
              26 +
              ((y === "Encode" ? a : -a) % 26)) %
              26),
        );
      });
    case 70:
      return btoa(
        bytes()
          .map((t) => String.fromCharCode(t))
          .join(""),
      );
    case 71:
      return new TextDecoder("utf-8", { fatal: true }).decode(
        Uint8Array.from(atob(s), (c) => c.charCodeAt(0)),
      );
    case 72:
      if (x === "Decode") {
        const box = document.createElement("textarea");
        box.innerHTML = s.replaceAll("<", "&lt;");
        return box.value;
      }
      return s
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
    case 73: {
      let abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ",
        morse =
          ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----. /".split(
            " ",
          );
      return x === "Encode"
        ? [...s.toUpperCase()]
            .map((c) => morse[abc.indexOf(c)] || "?")
            .join(" ")
        : tokens.map((c) => abc[morse.indexOf(c)] || "?").join("");
    }
    case 74:
    case 75:
      check(
        Number.isInteger(a) && a >= 1 && a <= 1000,
        "Choose an integer from 1 to 1000.",
      );
      return i === 74
        ? Array.from({ length: a }, () => crypto.randomUUID()).join("\n")
        : Array.from(
            crypto.getRandomValues(new Uint8Array(a)),
            (v) =>
              "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_"[
                v % 64
              ],
          ).join("");
    case 76:
      return {
        blob: await (await fetch(await QR.toDataURL(s, { width: 640 }))).blob(),
        name: "qr.png",
      };
    case 77:
      return bytes()
        .map((n) => n.toString(2).padStart(8, "0"))
        .join(" ");
    case 78:
      check(Number.isInteger(a) && a > 0 && a <= 100);
      return Array(a)
        .fill(
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        )
        .join("\n\n");
    case 79: {
      let options = lines.filter((t) => t.trim());
      check(options.length);
      return options[Math.floor(Math.random() * options.length)];
    }
    case 80:
      check(Number.isSafeInteger(a) && Number.isSafeInteger(b) && b >= a);
      return Math.floor(Math.random() * (b - a + 1)) + a;
    case 81: {
      check(s.length <= 1500, "Use up to 1500 characters.");
      let speaker = (await import("mespeak")).default;
      if (!speaker.isConfigLoaded())
        speaker.loadConfig(
          (await import("mespeak/src/mespeak_config.json")).default,
        );
      speaker.loadVoice((await import("mespeak/voices/en/en-us.json")).default);
      let data = speaker.speak(s, { rawdata: "array" });
      check(data?.length > 44, "Could not generate audio.");
      return {
        name: "speech.wav",
        blob: new Blob([new Uint8Array(data)], { type: "audio/wav" }),
      };
    }
    case 82: {
      let chunks = (await import("diff")).diffWords(s, x, { timeout: 1500 });
      check(chunks, "Try a shorter text.");
      return chunks
        .map((t) =>
          t.added
            ? "[+ " + t.value + "]"
            : t.removed
              ? "[- " + t.value + "]"
              : t.value,
        )
        .join("");
    }
    case 83: {
      let base = tokens
        .join("")
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "");
      check(base);
      return [
        "its_" + base,
        base + ".studio",
        "the_" + base,
        base + Math.floor(100 + Math.random() * 900),
        "hey" + base,
      ].join("\n");
    }
    case 84:
    case 85:
      return (
        s
          .match(i === 84 ? /[\w.+-]+@[\w.-]+\.\w+/g : /https?:\/\/[^\s<>"]+/gi)
          ?.join("\n") || "No matches"
      );
    case 86: {
      let phone = x.replace(/[^0-9]/g, "");
      check(
        phone.length >= 7 && phone.length <= 15,
        "Include your country code.",
      );
      return "https://wa.me/" + phone + "?text=" + encodeURIComponent(s);
    }
    case 87:
      check(/^[^\s?&@]+@[^\s?&@]+$/.test(x), "Check your email address.");
      return (
        "mailto:" +
        encodeURIComponent(x).replace("%40", "@") +
        "?subject=" +
        encodeURIComponent(y) +
        "&body=" +
        encodeURIComponent(s)
      );
    case 88:
    case 125:
      return fmt((a * b) / (i === 88 ? 100 : 1));
    case 89:
      return percent(((b - a) / Math.abs(a)) * 100);
    case 90:
      return fmt(a * (1 - b / 100)) + " · Saved " + fmt((a * b) / 100);
    case 91: {
      let v = z === "Add" ? a * (1 + b / 100) : a / (1 + b / 100);
      return fmt(v) + " · Tax " + fmt(Math.abs(a - v));
    }
    case 92:
    case 95:
      check(c > 0 && Number.isInteger(c) && r >= 0);
      return fmt(
        i === 92
          ? r
            ? (a * r) / (1 - (1 + r) ** -c)
            : a / c
          : r
            ? (a * ((1 + r) ** c - 1) * (1 + r)) / r
            : a * c,
      );
    case 93:
    case 94: {
      let v = i === 93 ? (a * b * c) / 100 : a * ((1 + b / 100) ** c - 1);
      return "Interest " + fmt(v) + " · Total " + fmt(a + v);
    }
    case 96:
      return fmt(a * (1 + b / 400) ** (4 * c));
    case 97:
      check(c > 0 && Number.isInteger(c));
      return fmt((a * (1 + b / 100)) / c) + " per person";
    case 98: {
      let list = x
          .trim()
          .split(/[,\s]+/)
          .map(Number)
          .sort((a, b) => a - b),
        k = Math.floor(list.length / 2);
      return (
        "Mean " +
        fmt(list.reduce((a, b) => a + b) / list.length) +
        " · Median " +
        fmt(list.length % 2 ? list[k] : (list[k] + list[k - 1]) / 2) +
        " · Min " +
        list[0] +
        " · Max " +
        list.at(-1)
      );
    }
    case 99: {
      let today = new Date(),
        date = new Date(x + "T00:00:00");
      check(date <= today);
      let n = today.getFullYear() - date.getFullYear();
      date.setFullYear(today.getFullYear());
      return n - Number(date > today) + " years";
    }
    case 100:
      return fmt(Math.abs(Date.parse(x) - Date.parse(y)) / 86400000) + " days";
    case 101: {
      check(c >= 1 && Number.isInteger(c) && b >= 0);
      const factor = (1 + b / 400) ** (1 / 3);
      return fmt(b ? (a * factor * (factor ** c - 1)) / (factor - 1) : a * c);
    }
    case 102:
      check(a > 0 && b > 0);
      return fmt(a / (b / 100) ** 2) + " kg/m²";
    case 103:
      return fmt((a / b) * c);
    case 104:
      return fmt(a * b + c);
    case 105:
      check(a >= 0 && a <= b);
      return percent((a / b) * 100);
    case 106:
      check(a >= 0 && a <= 10);
      return percent(a * b);
    case 107:
      return fmt(evaluate(x));
    case 108:
      return fmt(a * (1 + b / 100));
    case 109:
      return "Extra " + fmt(b * c + d - a) + " · Total " + fmt(b * c + d);
    case 110: {
      let m = ((minutes(y) - minutes(x) + 1440) % 1440) - c;
      check(m >= 0 && c >= 0);
      return Math.floor(m / 60) + " h " + (m % 60) + " min";
    }
    case 113: {
      let v =
        y === "Celsius" ? a : y === "Kelvin" ? a - 273.15 : (a - 32) / 1.8;
      check(v >= -273.15);
      return (
        fmt(z === "Celsius" ? v : z === "Kelvin" ? v + 273.15 : v * 1.8 + 32) +
        " " +
        z
      );
    }
    case 121: {
      const base = units[10];
      let v = parseInt(x, base[y]);
      check(
        Number.isSafeInteger(v) &&
          v.toString(base[y]) === x.toLowerCase().replace(/^0+(?=.)/, ""),
      );
      return v.toString(base[z]).toUpperCase();
    }
    case 122:
      return roman(x);
    case 123:
      check(Number.isSafeInteger(a));
      return words.toWords(a);
    case 124:
      check(b > 0);
      return z === "PX to REM" ? fmt(a / b) + " rem" : fmt(a * b) + " px";
    case 126: {
      let sizes = { UK: 0, "US men": 1, "US women": 2, EU: 33 };
      return fmt(a - sizes[y] + sizes[z]) + " " + z;
    }
    default: {
      let u = units[i - 111];
      return fmt((a * u[y]) / u[z]) + " " + z;
    }
  }
}
