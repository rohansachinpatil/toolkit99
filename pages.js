import { tools, groups } from "./catalog.js";
import { notes } from "./guides.js";
export const special = "compress-pdf-to-200kb";
export const href = (t) => "/" + t.id + "/";
const titles = {
  0: "Merge PDF Files Online Free – Combine PDFs",
  1: "Split PDF Online – Separate Pages for Free",
  2: "Extract PDF Pages Online",
  3: "Delete Pages from a PDF Online",
  4: "Rotate PDF Pages Online",
  5: "Reverse PDF Page Order",
  6: "Compress PDF Online Free – Choose a Target Size",
  7: "PDF to JPG Converter – Save Pages as Images",
  8: "PDF to PNG Converter",
  9: "JPG to PDF Converter – Combine Photos into One PDF",
  10: "PNG to PDF Converter",
  11: "PDF to Text Converter – Extract Selectable Text",
  14: "Sign PDF Online – Draw a Signature",
  24: "Compress Image Online to 20KB, 50KB or Any Size",
  25: "Resize Image Online by Width and Height",
  37: "Remove White Background from Image – Free PNG",
  38: "Passport Photo Maker Online – 35 × 45 mm",
  45: "YouTube Thumbnail Resizer – 1280 × 720",
  54: "Compress Image to 100KB Online Free",
  55: "Word Counter – Characters, Lines and Reading Time",
  64: "JSON Formatter & Validator Online",
  76: "Free QR Code Generator – Download PNG",
  81: "Text to Speech – English WAV Download",
  92: "Loan EMI Calculator – Monthly Repayment Estimate",
  99: "Age Calculator by Date of Birth",
  100: "Days Between Dates Calculator",
  104: "Electricity Bill Calculator",
  108: "Salary Hike Calculator – New Salary After a Raise",
  125: "Currency Converter with Custom Exchange Rate",
};
export const home = {
  id: "",
  path: "/",
  title: "Free Online PDF & Image Tools, Calculators | toolkit99",
  description:
    "Merge PDFs, compress photos, resize images, format JSON and use calculators. 99+ free online tools process inputs locally in your browser.",
};
const snippets = {
  0: "Combine PDF files into one document. Rearrange files before merging and download the finished PDF without uploading your documents.",
  1: "Split a PDF into individual pages or groups of pages. Download the separate files in one ZIP archive, directly from your browser.",
  6: "Reduce a PDF to a custom size in KB. Choose between keeping selectable text and compressing scanned pages, then check the final size.",
  7: "Convert each page of a PDF to JPG and download the images together in a ZIP. The conversion runs locally in your browser.",
  9: "Combine JPG photos into a single PDF in the order you choose. Turn each image into its own page and download the result.",
  14: "Draw a signature on your phone or computer, choose a PDF page, and adjust the signature position and size before downloading.",
  24: "Reduce photo size in KB for online forms. Set a target such as 20KB or 50KB and compare your original photo with the compressed JPEG.",
  25: "Resize an image to exact pixel dimensions. Enter the width and height, then download a resized copy from your browser.",
  37: "Turn a white background transparent and download a PNG. Adjust the threshold for off-white areas and compare the result.",
  38: "Make a 35 × 45 mm passport photo from a portrait. Download a single photo or six on one print sheet, sized for 300 dpi printing.",
  54: "Compress a photo for a 100KB file limit. Compare the original with the smaller JPEG and check the final dimensions before submitting.",
  55: "Count words, characters and lines in a draft. Get an estimated reading time as well as a word count, directly in your browser.",
  64: "Format nested JSON with indentation and check for syntax errors. Paste an object or array and copy the formatted output.",
  73: "Translate letters and digits to Morse code, or decode a sequence of dots and dashes. Use a slash to separate words.",
  76: "Create and download a QR code for a URL or text. The image is generated in your browser without a redirect service.",
  92: "Estimate a monthly loan payment using the amount borrowed, the annual interest rate and the term in months. Fees are excluded.",
  111: "Convert kilometres, metres, miles, feet, inches and other lengths. Choose both units and get a result without rounding to whole numbers.",
  112: "Convert kilograms to pounds, grams to ounces or tonnes to kilograms. Switch the source and destination units to convert back.",
  113: "Convert temperatures between Celsius, Fahrenheit and kelvin. Enter the value and choose a pair of temperature scales.",
  114: "Convert land or floor area between square feet, square metres, acres, hectares, guntha and square kilometres.",
  115: "Convert litres, millilitres, US gallons and US cups. Choose the input and output units for your recipe or volume measurement.",
  116: "Convert speeds between km/h, mph, metres per second and knots. Check a travel speed or convert a value for a calculation.",
  117: "Convert file sizes between bytes, bits, KB, MB, GB, TB, MiB and GiB. Compare decimal and binary storage units.",
  118: "Convert days, hours, minutes, seconds, weeks or milliseconds. Enter a fractional duration such as 1.5 hours to get 90 minutes.",
  119: "Convert pressure readings between bar, pascals, kilopascals, psi and atmospheres. Pick the source and destination units.",
  120: "Convert energy between kilowatt-hours, joules, kilojoules and kilocalories. Enter the original amount and select two units.",
  121: "Convert integers between binary, decimal, octal and hexadecimal. Choose the original base and the output base.",
};
const main = tools.map((t) => {
  let name = titles[t.index] || t.name;
  let intro = t.desc.replace(/[.]$/, "") + ".";
  const note = notes[t.index];
  if (!note) throw Error("Missing tool guide " + t.id);
  const phrase = note.split(/(?<=\.) (?=[A-Z0-9])/)[0];
  const description =
    snippets[t.index] ??
    ([intro, phrase].join(" ").length <= 157
      ? intro + " " + phrase
      : note.length <= 160
        ? note
        : intro +
          " Use " +
          t.name +
          " in your browser. Your inputs stay on this device.");
  return {
    id: t.id,
    path: href(t),
    t,
    title: name + " | toolkit99",
    description,
    heading: t.name,
    note,
  };
});
export const target = {
  t: tools[6],
  id: special,
  path: "/" + special + "/",
  heading: "Compress PDF to 200KB",
  title: "Compress PDF to 200KB Online Free | toolkit99",
  description:
    "Check if your PDF is under 200KB and shrink larger scans in your browser. See the exact byte count before downloading. No upload or watermark.",
  note: "For a form that says “under 200KB”, aim for fewer than 200,000 bytes. A file shown as 198 KB by some devices can still contain 202,752 bytes. This tool checks the actual byte count.",
};
export const categoryPages = groups
  .map((name, g) => ({
    id: ["pdf-tools", "image-tools", "text-tools", "calculators", "converters"][
      g
    ],
    g,
    heading: name + " tools",
    title:
      [
        "Free PDF Tools – Merge, Split, Compress and Sign",
        "Image Tools – Resize, Crop and Convert Photos",
        "Text and Code Tools – Count, Format and Convert",
        "Free Calculators for Work, Study and Finance",
        "Unit Converters for Length, Weight, Time and More",
      ][g] + " | toolkit99",
    description: [
      "Combine and split documents, compress scans, sign pages and export images. Browse all 24 PDF tools.",
      "Prepare a photo for a form, adjust colour, add a watermark or convert image formats with 31 browser tools.",
      "Explore 33 text and code tools for editing lists, comparing drafts, generating QR codes and working with JSON.",
      "Choose from 23 calculators for percentages, monthly payments, dates, work hours, marks and more.",
      "Convert everyday measurements, time, file sizes, number bases and currencies using 16 free converters.",
    ][g],
  }))
  .map((p) => ({ ...p, path: href(p) }));
export const info = [
  [
    "about",
    "About toolkit99",
    "How toolkit99 processes documents and images, calculates estimates and handles file transfers.",
  ],
  [
    "privacy",
    "Privacy",
    "See what stays in your browser and what is sent to the server when you request a file transfer.",
  ],
  [
    "how-to-reduce-pdf-size",
    "How to reduce PDF size for an online form",
    "Learn how to meet a PDF upload limit, preserve selectable text and check the readability of a compressed scan.",
  ],
].map(([id, heading, description]) => ({
  id,
  heading,
  description,
  title: heading + (id === "about" ? "" : " | toolkit99"),
  path: "/" + id + "/",
}));
export const pages = [home, ...main, target, ...categoryPages, ...info];
export const byPath = (path) => pages.find((p) => p.path === path);
export const notFound = {
  id: "404",
  path: "/404/",
  title: "Page not found | toolkit99",
  heading: "Page not found",
  description: "Choose a tool from the directory.",
};
export function related(t) {
  const picks = {
    0: [1, 6, 20],
    1: [2, 3, 0],
    6: [0, 2, 11],
    24: [25, 26, 54],
    25: [24, 26, 38],
    38: [25, 24, 37],
    54: [24, 25, 27],
    55: [56, 59, 82],
    88: [89, 90, 105],
  };
  if (picks[t.index]) return picks[t.index].map((i) => tools[i]);
  const group = tools.filter((v) => v.g === t.g),
    n = group.indexOf(t);
  return [-1, 1, 2].map((k) => group[(n + k + group.length) % group.length]);
}
