import React from "react";
import { tools } from "./catalog";
import { target, sizePages, related, href, categoryPages, info } from "./pages";

const examples = {
  0: ["How do I combine an assignment and a cover page?", "Add the cover PDF first, then the assignment. If the cover is a photo, convert it with JPG to PDF first. A two-page cover and a six-page assignment should yield eight pages. Open the result to confirm the order.", "/jpg-to-pdf/", "Convert a photo to PDF"],
  6: ["What if the compressed file is still too large?", "A selectable-text PDF may already be efficiently encoded. Keep text can preserve the original page content but is not a guarantee of a smaller file. Balanced and Smallest rasterize pages, so inspect fine print and do not expect links or forms to remain interactive.", "/delete-pages/", "Remove unnecessary pages"],
  7: ["When is JPG better than PNG?", "JPG is often convenient for photographs; PNG can retain sharp edges in diagrams and screenshots. Exported pages are images, not editable text. Unzip the download and inspect the pages at the intended display size.", "/pdf-to-png/", "Convert PDF to PNG"],
  9: ["How can I make a PDF from phone photos?", "Photograph each page square-on in even light. Crop unwanted margins before adding the photos in reading order. Each image becomes a page; review the PDF before submitting it.", "/crop-image/", "Crop a photo"],
  24: ["What is the difference between KB and pixels?", "KB describes how much storage a file uses, while pixels describe its dimensions. A 50KB target does not guarantee a particular width or height. Check both requirements after compression; JPEG output may have smaller dimensions.", "/resize-image/", "Set image dimensions"],
  25: ["How can I resize without stretching a photo?", "Keep the original aspect ratio when selecting the new dimensions. For example, an 800 × 600 image can become 400 × 300. If the destination needs a square, crop first instead of stretching.", "/crop-image/", "Crop before resizing"],
  37: ["Can this remove a complex photo background?", "This tool removes white or near-white pixels, not arbitrary backgrounds using AI. White parts of the foreground may also become transparent. Adjust the threshold gradually and inspect the PNG against a dark background.", "/jpg-to-png/", "Convert JPG to PNG"],
  38: ["Will every application accept this passport photo?", "The maker targets 35 × 45 mm at 300 dpi. Requirements vary by authority and application, so check the official instructions for background, pose, dimensions and file size. Compression can alter pixel dimensions.", "/reduce-image-to-50kb/", "Compress the finished photo"],
  52: ["How should I prepare a signature scan?", "Use dark ink on plain paper, photograph it evenly and crop extra margins. Adjust the threshold until the strokes are clear. Check the official form requirements before resizing or compressing the cleaned file.", "/reduce-image-to-20kb/", "Compress a signature image"],
  54: ["What if my photo is already below the limit?", "Check whether the portal also specifies minimum dimensions or file size. Recompressing an already small image can lose detail. Keep the original if it meets every requirement, and inspect each new copy.", "/resize-image/", "Check the required dimensions"],
  64: ["Why does valid-looking JSON fail?", "JSON requires double quotes around object keys and string values. Trailing commas, comments and unescaped line breaks inside strings are invalid. Formatting adds indentation; it does not verify that the data matches an application schema.", "/json-minifier/", "Minify valid JSON"],
};
export function Help({ page }) {
  const t = page.t;
  return (
    <aside className="reading">
      <h2>
        {page === target || page.kb || page.id === "passport-photo-20kb"
          ? "Will my file fit the upload limit?"
          : "Using " + t.name}
      </h2>
      <p>{page.note}</p>
      <h3>How to use {t.name}</h3>
      <ol>
        <li>
          {t.g < 2
            ? "Select your file above. It is processed on this device, not uploaded."
            : t.g === 2
              ? "Type or paste your text above."
              : "Enter your values in the fields above."}
        </li>
        <li>Adjust the options if needed, then press the run button.</li>
        <li>
          Check the result carefully
          {t.g < 2 ? " and download the finished file" : ""}. Keep your
          original unchanged in case you need to try different settings.
        </li>
      </ol>
      <h3>Is {t.name} free and private?</h3>
      <p>
        Yes. {t.name} is free with no sign-up, and it runs entirely in your
        browser, so your {t.g < 2 ? "files" : "inputs"} never leave this
        device. It works on phones and computers with a modern browser.
      </p>
      {examples[t.index] && (
        <section>
          <h3>{examples[t.index][0]}</h3>
          <p>{examples[t.index][1]}</p>
          <a href={examples[t.index][2]}>{examples[t.index][3]}</a>
        </section>
      )}
      {page === target && (
        <>
          <h3>Which setting should I choose?</h3>
          <p>
            For a scan, try Balanced first. If the file is still too large, try
            Smallest and zoom in to check fine print and signatures. For a
            document with links or selectable text, use Keep text. It may save
            less space.
          </p>
          <h3>What if it still exceeds 200KB?</h3>
          <p>
            Remove blank pages or split the document if the form allows separate
            uploads. A long scan may be impossible to shrink enough without
            losing detail. Always keep your original.
          </p>
          <a href="/compress-pdf/">Choose another PDF size</a>
        </>
      )}
      {t.index === 6 && (
        <p>
          <a href="/how-to-reduce-pdf-size/">
            How to prepare a PDF for an online form
          </a>
        </p>
      )}
      {(page.kb || page.id === "passport-photo-20kb" || page === target) && (
        <>
          <h3>Need a different size?</h3>
          <div className="related">
            <a href={target.path}>Compress PDF to 200KB</a>
            {sizePages
              .filter((s) => s.path !== page.path)
              .map((s) => (
                <a href={s.path} key={s.id}>{s.heading}</a>
              ))}
          </div>
        </>
      )}
      <h3>Related tools</h3>
      <div className="related">
        {related(t).map((item) => (
          <a href={href(item)} key={item.id}>
            {item.name}
          </a>
        ))}
      </div>
    </aside>
  );
}
export function Footer() {
  return (
    <footer className="site-end">
      <a href="/">toolkit99</a>
      {info.map((i) => (
        <a href={i.path} key={i.id}>
          {i.id === "about"
            ? "About"
            : i.id === "privacy"
              ? "Privacy"
              : i.id === "contact"
                ? "Contact"
                : i.id === "terms"
                  ? "Terms"
                  : i.id === "how-to-reduce-pdf-size"
                    ? "PDF size guide"
                    : i.heading}
        </a>
      ))}
    </footer>
  );
}


const guides = {
  "blog/reduce-pdf-size-200kb": {
    intro: "Exam, job and admission forms reject PDFs over 200KB. Here is the fastest way to shrink yours without making it unreadable.",
    steps: [
      ["Check the limit", "Open the form instructions first. 200KB per file is different from 200KB total for all attachments."],
      ["Compress", "Use Compress PDF to 200KB below. Scanned pages: try Balanced. Text documents: Keep text keeps words selectable."],
      ["Verify", "Check the exact byte count and zoom into stamps, dates and signatures before uploading. Keep the original file."],
    ],
    links: [["/compress-pdf-to-200kb/", "Compress PDF to 200KB"], ["/compress-pdf/", "Compress PDF (any size)"], ["/jpg-to-pdf/", "JPG to PDF"]],
  },
  "blog/passport-photo-size-kb-limit": {
    intro: "Photo requirements vary by Indian exam, employer and application. Some forms specify dimensions and a separate KB range. Check the latest official instructions; 35 × 45 mm is one common format, not a universal rule.",
    steps: [
      ["Crop to size", "Make the 35 x 45 mm photo with the passport maker. Face centred, plain background, no shadows."],
      ["Hit the KB limit", "If the form caps size, run the photo through Reduce Image to 50KB or 20KB."],
      ["Check", "Open the final file at full size. Eyes and ears should be sharp, background plain."],
    ],
    links: [["/passport-photo-maker/", "Passport Photo Maker"], ["/reduce-to-100-kb/", "Reduce image to 100KB"], ["/reduce-image-to-50kb/", "Reduce image to 50KB"]],
  },
  "blog/signature-under-20kb": {
    intro: "Some exam or recruitment forms specify a 20KB signature limit; others specify a different range and pixel dimensions. Use the current official instructions as the source of truth.",
    steps: [
      ["Sign on white paper", "Use a dark pen on plain white paper, in good light, no shadows."],
      ["Clean it", "Run the photo through Signature Cleaner to isolate the ink on white."],
      ["Compress", "Reduce the cleaned image to 20KB and check the strokes are still clear."],
    ],
    links: [["/signature-cleaner/", "Signature Cleaner"], ["/reduce-image-to-20kb/", "Reduce image to 20KB"], ["/crop-image/", "Crop Image"]],
  },
  "blog/fix-image-size-exam-form": {
    intro: "If a portal rejects a photo, read its error message. It may check pixel dimensions, byte count, file format or image content. Fix the failed requirement and review the others before resubmitting.",
    steps: [
      ["Resize first", "Set exact pixel dimensions if the form gives them, for example 200 x 230 px."],
      ["Then compress", "Reduce to the KB limit: 100KB, 50KB or 20KB depending on the form."],
      ["Use JPG", "JPEG often uses less space for photographs than PNG. Convert only if the form accepts JPEG; keep a copy of the original."],
    ],
    links: [["/resize-image/", "Resize Image"], ["/compress-image/", "Compress Image"], ["/reduce-to-100-kb/", "Reduce image to 100KB"]],
  },
  "blog/merge-pdf-on-mobile": {
    intro: "Assignments and document sets often need one PDF. You can build it entirely on your phone, free, without uploading anything.",
    steps: [
      ["Photos first", "Turn page photos into a PDF with JPG to PDF, in the right order."],
      ["Merge", "Combine existing PDFs with Merge PDF and check page order."],
      ["Compress", "If the portal caps size, compress the final file to 1MB or 200KB."],
    ],
    links: [["/jpg-to-pdf/", "JPG to PDF"], ["/merge-pdf/", "Merge PDF"], ["/compress-pdf-to-1mb/", "Compress PDF to 1MB"]],
  },
};
function Guide({ id }) {
  const g = guides[id];
  return (
    <>
      <p>{g.intro}</p>
      <div className="related">
        {g.links.map(([path, label]) => (
          <a href={path} key={path}>{label}</a>
        ))}
      </div>
      {g.steps.map(([h, text], i) => (
        <div key={h}>
          <h2>{i + 1}. {h}</h2>
          <p>{text}</p>
        </div>
      ))}
      <div id="guide-ad" hidden aria-label="Advertisements"></div>
      <h2>FAQ</h2>
      <p>
        Is it free? Yes, and files are processed in your browser — nothing is
        uploaded. Always keep your original file and check the result before
        submitting.
      </p>
    </>
  );
}

export function Article({ page }) {
  return (
    <main className="reading article">
      <a href="/">All tools</a>
      <h1>{page.heading}</h1>
      {page.id === "privacy" ? (
        <>
          <h2>Tools and local storage</h2>
          <p>
            Our 99+ tools run in your browser. toolkit99 does not send the
            documents, images, text or values entered into those tools to the
            transfer server. This browser stores identifiers for up to four
            recently opened tools. Use Clear beside Recent to remove them.
          </p>
          <h2>File transfers</h2>
          <p>
            Send a file is a separate service. Selecting Upload &amp; get code
            sends the file and its name to temporary server storage. Anyone with
            site access and the six-digit code can retrieve it once. The code
            expires after ten minutes.{" "}
            {import.meta.env.VERCEL_TRANSFER
              ? "The server deletes each file part as it is retrieved. Unclaimed parts expire within 15 minutes and 10 seconds of storage. We use a short-lived record of a hashed IP address to limit transfer requests."
              : "The server deletes the file when retrieved and cleans up expired files on subsequent transfer requests."}{" "}
            Avoid sending confidential files.
          </p>
          <h2>Site access and advertising</h2>
          <p>
            The hosting service receives normal page requests, which can include
            the requested URL, IP address and browser details. Keep personal
            data out of URLs. This site uses Google AdSense. Google and its
            advertising partners may use cookies, web beacons, IP addresses
            and other identifiers to deliver and measure ads, prevent fraud
            and personalise ads based on visits to this and other sites.
          </p>
          <h2>Advertising choices</h2>
          <p>
            If Google displays a privacy message here, you can revisit your
            choices using the privacy settings link at the bottom of the page.
            You can also manage personalised Google ads in{" "}
            <a href="https://myadcenter.google.com/">My Ad Center</a> and
            opt out of interest-based advertising from participating vendors
            at <a href="https://optout.aboutads.info/">YourAdChoices</a>.
            Learn how Google uses data at{" "}
            <a href="https://policies.google.com/technologies/partner-sites">
              policies.google.com/technologies/partner-sites
            </a>
            .
          </p>
        </>
      ) : page.id === "about" ? (
        <>
          <p>
            toolkit99 brings common document, photo and calculation tasks together
            in one browser tab. The tools work locally so you can try several
            settings without uploading the same document each time.
          </p>
          <h2>Who operates toolkit99?</h2>
          <p>Toolkit99 is operated by ok cool., a digital agency in Nashik, India. We welcome bug reports and suggestions through our <a href="/contact/">contact page</a>. Read our <a href="/privacy/">privacy policy</a> for the distinction between local tools, temporary transfers and advertising.</p>
          <h2>What to check before you submit</h2>
          <p>
            Keep the original file. Check its replacement for readability,
            dimensions and file size before sending it to an employer, school or
            application portal. A drawn PDF signature is an image. It offers no
            identity verification.
          </p>
          <h2>Calculations</h2>
          <p>
            The calculators use the values you enter. Estimates depend on their
            assumptions, such as fixed monthly payments or a constant rate of
            return. The currency converter uses a rate you provide.
          </p>
          <h2>Explore the collection</h2>
          <div className="related">
            {categoryPages.map((c) => (
              <a key={c.id} href={c.path}>
                {c.heading}
              </a>
            ))}
          </div>
        </>
      ) : page.id === "contact" ? (
        <>
          <p>
            toolkit99 is run by ok cool., a digital agency in Nashik, India.
            For tool feedback, bug reports or a tool you want added, email{" "}
            <a href="mailto:okcoolindia@gmail.com">okcoolindia@gmail.com</a>.
          </p>
          <h2>Before you write</h2>
          <p>
            Tell us the tool name, your device and browser, and what happened.
            Please do not attach personal documents — the tools run in your
            browser and we cannot see your files.
          </p>
        </>
      ) : page.id === "terms" ? (
        <>
          <p>
            toolkit99 provides free browser tools as-is. By using the site you
            agree to these terms.
          </p>
          <h2>Your files and results</h2>
          <p>
            Tools process files on your device. You are responsible for
            checking every result — size, dimensions and readability — before
            submitting it to a form, employer or portal. Keep your original
            files. Calculator results are estimates, not financial, medical or
            legal advice.
          </p>
          <h2>File transfer</h2>
          <p>
            Send a file stores an upload temporarily so another device can
            retrieve it once with a six-digit code. Do not send confidential
            files or share codes with people you do not trust. We may limit or
            stop the service to prevent abuse.
          </p>
          <h2>Acceptable use</h2>
          <p>
            Do not use toolkit99 to break the law, infringe copyright, or
            attack the service. We may change or remove tools at any time.
          </p>
        </>
      ) : page.id.startsWith("blog/") ? (
        <Guide id={page.id} />
      ) : page.id === "404" ? (
        <p>
          That page isn’t in the directory. <a href="/">Search all 99+ tools</a>
          .
        </p>
      ) : (
        <>
          <p>
            A PDF can look sharp on your phone and still be too large for an
            application form. Start by checking what the form actually limits. A
            200KB cap per attachment is different from a 200KB total for the
            entire application.
          </p>
          <h2>1. Check the original first</h2>
          <p>
            Open <a href={target.path}>Compress PDF to 200KB</a> and select the
            file. If it already comes in under 200,000 bytes, keep the original.
            Some devices divide bytes by 1,024 and round off the number on
            screen. With a strict limit, even 200,000 bytes can be one byte too
            many.
          </p>
          <h2>2. Work out what takes up space</h2>
          <p>
            Try selecting a line of text. If the words highlight individually,
            start with Keep text. This rewrites the document without turning
            every page into an image. If the entire page is a scan, try
            Balanced. That mode renders each page as a JPEG inside a new PDF, so
            interactive forms and links will no longer work.
          </p>
          <h2>3. Spend the available space on the pages you need</h2>
          <p>
            At a 200KB limit, a ten-page file has less than 20KB per page on
            average, including PDF overhead. A single ID scan can use nearly ten
            times as much space for its details. Remove blank backs with{" "}
            <a href="/delete-pages/">Delete Pages</a>. If the portal asks only
            for a certificate, <a href="/extract-pages/">extract those pages</a>{" "}
            from the full report.
          </p>
          <h2>4. Inspect the downloaded copy</h2>
          <p>
            Compare page count and order with the source. Zoom in on dates,
            small digits and stamps. Try selecting a line if the recipient needs
            searchable text. If the upload is still too large, try Smallest only
            if the result remains legible. When the portal allows multiple
            attachments, <a href="/split-pdf/">split the document</a> instead of
            repeatedly compressing it.
          </p>
          <div id="guide-ad" hidden aria-label="Advertisements"></div>
          <h2>Other limits</h2>
          <p>
            Use the <a href="/compress-pdf/">adjustable PDF compressor</a> for a
            100KB, 500KB or custom target. Run each attempt from the original to
            avoid compounding image loss.
          </p>
        </>
      )}
    </main>
  );
}
