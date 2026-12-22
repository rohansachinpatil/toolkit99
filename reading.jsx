import React from "react";
import { tools } from "./catalog";
import { target, related, href, categoryPages, info } from "./pages";

export function Help({ page }) {
  const t = page.t;
  return (
    <aside className="reading">
      <h2>
        {page === target
          ? "Will my PDF fit the upload limit?"
          : "Using " + t.name}
      </h2>
      <p>{page.note}</p>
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
              : "PDF size guide"}
        </a>
      ))}
    </footer>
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
            transfer server. This browser stores your theme and up to four
            recently opened tool names. Use Clear beside Recent to remove them.
          </p>
          <h2>File transfers</h2>
          <p>
            Send a file is a separate service. Selecting Upload &amp; get code
            sends the file and its name to temporary server storage. Anyone with
            site access and the six-digit code can retrieve it once. The code
            expires after ten minutes. The server deletes the file when
            retrieved and cleans up expired files on subsequent transfer
            requests. Expiry does not guarantee immediate deletion. Avoid
            sending confidential files.
          </p>
          <h2>Site access</h2>
          <p>
            The hosting service receives normal page requests, which can include
            the requested URL, IP address and browser details. Keep personal
            data out of URLs. toolkit99 currently loads no advertising or
            analytics scripts.
          </p>
        </>
      ) : page.id === "about" ? (
        <>
          <p>
            toolkit99 brings common document, photo and calculation tasks together
            in one browser tab. The tools work locally so you can try several
            settings without uploading the same document each time.
          </p>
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
