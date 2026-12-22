export const groups = [
  "PDF",
  "Image",
  "Text & code",
  "Calculator",
  "Converter",
];
export const tools = [];
function group(g, rows) {
  for (let line of rows.trim().split("\n")) {
    let [name, desc, ...params] = line.split("|");
    tools.push({
      name,
      desc,
      g,
      id: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, ""),
      params: params.map(field),
      index: tools.length,
    });
  }
}
function field(p) {
  const [label, v = ""] = p.split(":");
  const choices = v.includes(",") ? v.split(",") : null;
  return {
    label,
    choices,
    type:
      choices || v.startsWith("@")
        ? "text"
        : /^\d{4}-/.test(v)
          ? "date"
          : v.includes(":")
            ? "time"
            : "number",
    value: choices?.[0] ?? v.replace(/^@/, ""),
  };
}
group(
  0,
  `
Merge PDF|Combine multiple PDFs in order
Split PDF|Split pages into groups in a ZIP|Pages per part:1
Extract Pages|Keep selected pages in a new PDF|Pages:@1
Delete Pages|Remove selected pages|Pages:@1
Rotate PDF|Turn all pages clockwise|Degrees:90,180,270
Reverse Pages|Flip the order of your pages
Compress PDF|Reduce file size for upload limits|Target KB:200|Mode:Balanced,Smallest,Keep text
PDF to JPG|Export pages as JPEG images
PDF to PNG|Export pages as PNG images
JPG to PDF|Turn photos into one document
PNG to PDF|Combine PNGs into a PDF
PDF to Text|Extract selectable text
Add Page Numbers|Number each page at the bottom|Start at:1
Watermark PDF|Add diagonal text to each page|Watermark:@DRAFT
Sign PDF|Draw your signature and place it|Page:1|Left %:55|Top %:76|Width %:32
Edit PDF Details|Set document metadata|Title:@Document|Author:@|Subject:@
Add Blank Page|Insert a blank page after a page|After page (0 for front):1
Resize PDF|Fit each page to a paper size|Paper:A4,Letter,A5
Crop PDF|Trim the edges on every page|Margin %:5
Odd / Even Pages|Separate odd and even pages
Reorder PDF|Arrange pages by number|Order:@2 1
PDF Info|Inspect page count and properties
Flatten PDF|Turn form fields into page content
PDF Pages to ZIP|Pack selected pages as individual PDFs|Pages:@all
`,
);
group(
  1,
  `
Compress Image|Shrink a photo to a target size|Target KB:20
Resize Image|Set exact pixel dimensions|Width:1080|Height:1080
Crop Image|Centre a photo in a new ratio|Ratio:1/1,4/5,16/9,9/16,3/2
PNG to JPG|Convert PNG to JPEG
JPG to PNG|Make a lossless PNG copy
Image to WebP|Make smaller images for the web
WebP to JPG|Save WebP as JPEG
Rotate or Flip Image|Turn or mirror a photo|Transform:90,180,270,Horizontal,Vertical
Photo Filters|Apply a colour effect|Filter:Sepia,Grayscale,Invert,Saturate
Brightness & Contrast|Adjust light and contrast|Brightness %:115|Contrast %:110
Blur Image|Soften details across a photo|Radius:6
Pixelate Image|Make a mosaic effect|Block size:12
Sharpen Image|Bring out fine details
Remove White Background|Make white pixels transparent|Threshold:240
Passport Photo Maker|35 × 45 mm at 300 dpi|Layout:Single,Print sheet
Image Border|Add a solid frame|Pixels:20|Colour:@#ffffff
Rounded Crop|Round corners or make a circle|Shape:Circle,Rounded
Add Text on Image|Place a caption over a photo|Caption:@Hello|Colour:@#ffffff
Watermark Image|Add a translucent mark|Text:@Sample
Instagram Post Size|Square 1080 × 1080 photo
Story or Reel Size|Vertical 1080 × 1920 crop
YouTube Thumbnail|Widescreen 1280 × 720 crop
Favicon Maker|Download a ZIP of site icons
Image Info|Inspect dimensions and format
Colour Palette|Find dominant hex colours
Image to Base64|Generate an inline data URL
Photo Collage|Arrange multiple images in a grid|Columns:2
Enlarge Image|Scale up with smoothing|Scale:2,3,4
Signature Cleaner|Isolate dark ink in a scan|Threshold:155
Scan to B/W Document|Clean up a photographed page|Threshold:170
Reduce to 100 KB|Fit a photo under a size limit|Target KB:100
`,
);
group(
  2,
  `
Word Counter|Count words and characters
Case Converter|Convert uppercase and lowercase|Case:Upper,Lower,Title,Sentence
Remove Duplicate Lines|Keep the first of each line
Sort Lines|Arrange lines alphabetically|Order:Ascending,Descending
Remove Extra Spaces|Clean up repeated whitespace
Reverse Text|Flip characters or word order|Reverse:Characters,Words
Find and Replace|Substitute all matches|Find:@hello|Replace with:@hi
URL Slug Generator|Create URL friendly text
Extract Numbers|List numbers in text
JSON Formatter|Validate and indent JSON
JSON Minifier|Remove JSON whitespace
Markdown to HTML|Generate HTML source
Hash Generator|Compute a text fingerprint|Algorithm:SHA-256,SHA-512,SHA-1
URL Encode / Decode|Convert URL components|Mode:Encode,Decode
Caesar Cipher|Shift letters in a message|Shift:3|Mode:Encode,Decode
Base64 Encoder|Encode UTF-8 text
Base64 Decoder|Read encoded text
HTML Entities|Escape or decode HTML|Mode:Encode,Decode
Morse Code|Translate letters and digits|Mode:Encode,Decode
UUID Generator|Create random IDs|Count:4
Password Generator|Create a random password|Length:20
QR Code Generator|Make a QR code from text
Text to Binary|Convert UTF-8 to bits
Lorem Ipsum|Generate placeholder paragraphs|Paragraphs:3
Random Picker|Pick a line from a list
Random Number|Choose an integer in a range|Minimum:1|Maximum:100
Text to Speech|Create a spoken English WAV file
Text Diff Checker|Compare your text with another version|Second text:@Hello again
Username Ideas|Suggest handles based on a name
Extract Emails|List email addresses in text
Extract URLs|List links in text
WhatsApp Link Maker|Create a link with a ready message|International number:@
Email Link Maker|Create a mailto link with a message|Recipient:@|Subject:@
`,
);
group(
  3,
  `
Percentage Calculator|Find a share of a value|Percent:15|Value:1000
Percentage Change|Measure a rise or fall|From:100|To:120
Discount Calculator|Price after savings|Price:1000|Discount %:20
GST Calculator|Add or remove tax|Amount:1000|Rate %:18|Mode:Add,Remove
EMI Calculator|Fixed monthly repayments|Principal:100000|Annual %:9|Months:24
Simple Interest|Interest without compounding|Principal:10000|Annual %:6|Years:3
Compound Interest|Annual compounding|Principal:10000|Annual %:8|Years:5
SIP Calculator|Monthly deposits at month start|Monthly:5000|Annual %:10|Months:60
FD Calculator|Fixed deposit with quarterly compounding|Principal:10000|Annual %:7|Years:3
Split Bill + Tip|Divide a bill plus tip|Bill:500|Tip %:10|People:2
Average Calculator|Mean of a list of numbers|Values:@10 20 30
Age Calculator|Completed years to today|Birth date:2000-01-01
Date Difference|Days between dates|Start:2026-01-01|End:2026-12-31
RD Calculator|Monthly deposit with quarterly compounding|Monthly:1000|Annual %:7|Months:24
BMI Calculator|Weight divided by height squared|Weight kg:70|Height cm:175
Fuel Cost|Estimate journey cost|Distance km:120|km per litre:15|Cost per litre:100
Electricity Bill|Estimate cost at a flat rate|Units:300|Cost per unit:6|Fixed charge:0
Marks Percentage|Calculate a score percentage|Obtained:85|Total:100
CGPA to Percentage|Use your institution’s multiplier|CGPA:8|Multiplier:9.5
Scientific Calculator|Arithmetic, powers, roots and radians|Expression:@2*(3+4^2)+sqrt(16)
Salary Hike Calculator|New salary after a raise|Salary:50000|Raise %:12
Loan vs Cash|Extra cost of buying on EMI|Cash price:20000|Monthly:1900|Months:12|Down payment:0
Work Hours Calculator|Time between shifts|Start HHMM:@0900|End HHMM:@1730|Break minutes:30
`,
);
export const units = [
  {
    m: 1,
    km: 1000,
    cm: 0.01,
    mm: 0.001,
    miles: 1609.344,
    ft: 0.3048,
    inches: 0.0254,
    yards: 0.9144,
  },
  { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523125, tonnes: 1000 },
  { Celsius: 1, Fahrenheit: 1, Kelvin: 1 },
  {
    "m²": 1,
    "ft²": 0.09290304,
    acres: 4046.8564224,
    hectares: 10000,
    guntha: 101.17141056,
    "km²": 1e6,
  },
  { litres: 1, ml: 0.001, "US gallons": 3.785411784, "US cups": 0.2365882365 },
  { "km/h": 1, mph: 1.609344, "m/s": 3.6, knots: 1.852 },
  {
    MB: 1e6,
    GB: 1e9,
    TB: 1e12,
    KB: 1000,
    bytes: 1,
    bits: 0.125,
    MiB: 1048576,
    GiB: 1073741824,
  },
  {
    hours: 3600,
    minutes: 60,
    seconds: 1,
    days: 86400,
    weeks: 604800,
    ms: 0.001,
  },
  { bar: 1e5, Pa: 1, kPa: 1e3, psi: 6894.757, atm: 101325 },
  { kWh: 36e5, joules: 1, kJ: 1000, kcal: 4184 },
  { Decimal: 10, Binary: 2, Octal: 8, Hex: 16 },
];
units.forEach((u, i) => {
  let k = Object.keys(u);
  group(
    4,
    [
      "Length",
      "Weight",
      "Temperature",
      "Area",
      "Volume",
      "Speed",
      "Data Size",
      "Time",
      "Pressure",
      "Energy",
      "Number Base",
    ][i] +
      " Converter|" +
      k.join(" · ") +
      "|Value:" +
      (i === 10 ? "@15" : "1") +
      "|From:" +
      k +
      "|To:" +
      k.slice(1).concat(k[0]),
  );
});
group(
  4,
  `
Roman Numerals|Convert whole numbers both ways|Value:@2026
Number to Words|Write out an integer|Value:12345
PX to REM Converter|Size text for the web|Value:16|Root px:16|Direction:PX to REM,REM to PX
Currency Converter|Use your own exchange rate|Amount:100|Rate:1.2
Shoe Size Converter|Approximate adult sizes|Size:8|From:UK,US men,US women,EU|To:EU,UK,US men,US women
`,
);
export const byId = (id) => tools.find((t) => t.id === id);
