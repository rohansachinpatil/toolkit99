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
  24: "Compress Image to 20KB, 50KB or a Custom Size",
  25: "Resize Image Online by Width and Height",
  37: "Remove White Background – Transparent PNG",
  38: "Passport Size Photo Maker Online Free (35x45mm)",
  45: "YouTube Thumbnail Resizer – 1280 × 720",
  54: "Reduce Image Size to 100KB Online Free",
  52: "Signature Cleaner for Online Forms – Clean Scanned Ink",
  55: "Word Counter – Characters, Lines and Reading Time",
  64: "JSON Formatter and Validator",
  76: "QR Code Generator Online Free",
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
  title: "Toolkit99 – Free Online PDF, Image Tools & Calculators",
  description:
    "Merge PDFs, compress photos, resize images, format JSON and calculate percentages with 99+ free online tools. No sign-up; process inputs in your browser.",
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
  38: "Make a passport size photo (35x45mm, 300dpi) from any photo. Free, print-ready, no upload.",
  52: "Clean a scanned signature by isolating dark ink. Download the result, then resize or compress it if your application requires it.",
  54: "Compress JPG/PNG photo under 100KB for govt and exam forms. Free, works on mobile.",
  55: "Count words, characters and lines in a draft. Get an estimated reading time as well as a word count, directly in your browser.",
  64: "Format nested JSON with indentation and check for syntax errors. Paste an object or array and copy the formatted output.",
  73: "Translate letters and digits to Morse code, or decode a sequence of dots and dashes. Use a slash to separate words.",
  76: "Generate a QR code from a URL or text and download the PNG. The code contains your input directly; destination links may expire.",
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
// Size-specific landing pages: same tool, preset target KB (param 0 hidden).
const sizeDefs = [
  [6, 100, "compress-pdf-to-100kb", "Compress PDF to 100KB", "Compress PDF to 100KB Online Free | toolkit99", "Reduce PDF under 100KB for strict form limits. Free, no sign-up, browser-based.", "If your form specifies a 100KB limit, select a PDF on your device and try the preset. Check the byte count and readability; some documents cannot meet this limit without removing pages."],
  [6, 500, "compress-pdf-to-500kb", "Compress PDF to 500KB", "Compress PDF to 500KB Online Free | toolkit99", "Shrink a large PDF under 500KB while keeping pages readable. Free online compressor.", "Scanned documents often cross 500KB. Compress them here and check the exact size before downloading."],
  [6, 1000, "compress-pdf-to-1mb", "Compress PDF to 1MB", "Compress PDF to 1MB Online Free | toolkit99", "Reduce PDF size to under 1MB for email and form uploads. Free, private, no watermark.", "For a 1MB limit, check whether the portal counts 1,000,000 bytes or 1,048,576 bytes. Start with the 1MB preset and check the final size before submitting."],
  [6, 2000, "compress-pdf-to-2mb", "Compress PDF to 2MB", "Compress PDF to 2MB Online Free | toolkit99", "Try to reduce a PDF to 2MB. Keep text mode preserves selectable text but may not meet the target.", "For a report with a 2MB cap, try Keep text before rasterizing pages. Inspect charts and fine print after compression and retain the original."],
  [54, 20, "reduce-image-to-20kb", "Reduce Image to 20KB", "Reduce Image to 20KB Online Free | toolkit99", "Compress photo/signature under 20KB for SSC, railway and bank forms. Free.", "If an application specifies a 20KB signature limit, crop excess margins before compression. Check the result against the required minimum dimensions and byte count."],
  [54, 50, "reduce-image-to-50kb", "Reduce Image to 50KB", "Reduce Image to 50KB Online Free | toolkit99", "Shrink JPG photo under 50KB for online exam forms. Free, mobile friendly.", "Photo limit 50KB? Upload, set target, download a form-ready image in seconds."],
  [54, 200, "reduce-image-to-200kb", "Reduce Image to 200KB", "Reduce Image to 200KB Online Free | toolkit99", "Compress image under 200KB online free. Keep quality, no sign-up.", "Bring any photo under 200KB for admissions and job portals."],
  [38, null, "passport-photo-20kb", "Passport Photo Under 20KB/50KB", "Passport Photo Under 20KB/50KB for Online Form | toolkit99", "Prepare a 35 × 45 mm photo, then use the linked image compressor to aim for your form’s 20KB or 50KB limit.", "This is a two-step workflow: make the 35 × 45 mm photo here, then use Reduce Image to 20KB or 50KB below if the form requires it. Check the current official instructions for dimensions and file size."],
];
export const sizePages = sizeDefs.map(([i, kb, id, heading, title, description, note]) => ({
  t: tools[i], kb, id, path: "/" + id + "/", heading, title, description, note,
}));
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
    "contact",
    "Contact toolkit99",
    "Contact toolkit99 for tool feedback, bug reports and feature requests.",
  ],
  [
    "terms",
    "Terms of Use",
    "Terms for using toolkit99 free browser tools and the temporary file transfer service.",
  ],
  [
    "blog/reduce-pdf-size-200kb",
    "How to Reduce PDF Size to 200KB for Online Forms",
    "Step-by-step: shrink a PDF under 200KB for exam, job and admission forms without losing readability.",
  ],
  [
    "blog/passport-photo-size-kb-limit",
    "Passport Photo Size & KB Limit for SSC, Bank, Railway Forms",
    "Passport photo dimensions and KB limits for Indian exam forms, and how to make a photo that gets accepted.",
  ],
  [
    "blog/signature-under-20kb",
    "Signature Upload Size: How to Make Signature Under 20KB",
    "Make a clean signature image under 20KB for SSC, bank and railway form uploads.",
  ],
  [
    "blog/fix-image-size-exam-form",
    "Photo Rejected? Fix Image Size for Exam Forms (100KB/50KB/20KB)",
    "Fix photo dimension and KB size rejections on exam and govt job forms.",
  ],
  [
    "blog/merge-pdf-on-mobile",
    "Merge PDF for Assignments & Documents on Mobile",
    "Combine photos and PDFs into one document on your phone, then compress it for upload.",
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
export const pages = [home, ...main, target, ...sizePages, ...categoryPages, ...info];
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
