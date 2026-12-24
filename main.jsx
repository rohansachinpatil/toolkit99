import { target, sizePages, byPath, categoryPages, href, home, notFound } from "./pages";
import { Help, Footer, Article } from "./reading";
import Breadcrumb from "@/components/ui/breadcrumb";
import DotBackground from "./components/ui/dot-background";
import React, { useEffect, useState, useRef } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { motion, MotionConfig } from "framer-motion";
import {
  Wrench,
  Send,
  Sun,

  Search,
  X,
  ChevronUp,
  ShieldCheck,
  Download,
  Play,
  Files,
  Scissors,
  Minimize2,
  FileImage,
  Image,
  Scaling,
  Eraser,
  FileText,
  Type,
  Calculator,
  Ruler,
  CodeXml,
  PenLine,
  Crop,
  Palette,
  RefreshCw,
  FileOutput,
  Trash2,
  RotateCw,
  ArrowDownAZ,
  Camera,
  Braces,
  Ratio,
  Hash,
  ChartNoAxesColumn,
  Layers,
  Stamp,
  Images,
} from "lucide-react";
import { Watcher } from "./Watcher";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { tools, groups, byId } from "./catalog";
import {
  Transfer,
  ToastStack,
  toast,
  Drop,
  FileList,
  DownloadFile,
  Comparison,
  CopyButton,
  Signature,
} from "./parts";
import "@fontsource-variable/dm-sans";
import "./style.css";
import "./tools.css";
import "./minimal.css";
const popular = [0, 1, 6, 7, 9, 24, 25, 37].map((i) => tools[i]);
const toolsByGroup = groups.map((_, g) => tools.filter((t) => t.g === g));
const icons = [
  Files,
  Scissors,
  FileOutput,
  Trash2,
  RotateCw,
  ArrowDownAZ,
  Minimize2,
  FileImage,
  FileImage,
  FileImage,
  FileImage,
  FileText,
  Hash,
  Stamp,
  PenLine,
  Type,
  Layers,
  Scaling,
  Crop,
  Palette,
  Layers,
  FileText,
  Files,
  Type,
  Minimize2,
  Scaling,
  Crop,
  Image,
  Image,
  Image,
  Image,
  RotateCw,
  Palette,
  Sun,
  Image,
  Ratio,
  Image,
  Eraser,
  Camera,
];
function Icon({ t }) {
  let I =
    icons[t.index] ||
    [
      [FileText],
      [Image, Images, Palette, Camera],
      [CodeXml, Type, Braces, Hash],
      [Calculator, ChartNoAxesColumn],
      [Ruler, RefreshCw],
    ][t.g][t.index % [1, 4, 4, 2, 2][t.g]];
  return (
    <span className="icon">
      <I />
    </span>
  );
}
function store(key, v) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}
function read(key, f) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? f;
  } catch {
    return f;
  }
}
function Brand() {
  return (
    <a href="/" className="brand" onClick={() => window.scrollTo(0, 0)}>
      <span>
        <Wrench />
      </span>
      toolkit99<i>.</i>
    </a>
  );
}
function Header() {
  let [up, show] = useState(false);
  useEffect(() => {
    const fn = () => show(scrollY > 660);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <header>
        <nav>
          <Brand />
          <Button asChild>
            <a href="/#transfer">
              <Send />
              Send a file
            </a>
          </Button>
        </nav>
      </header>
      {up && (
        <button
          className="top"
          aria-label="Back to top"
          onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ChevronUp />
        </button>
      )}
    </>
  );
}
function Art() {
  return (
    <div className="buddy">
      <Watcher
        size={126}
        eyeScale={1.56}
        eyeWidth={0.88}
        eyeHeight={1.13}
        follow={34}
        shape="Ball"
        within="body"
      />
      <em />
    </div>
  );
}

// Keep the directory intact while the user types in the search box.
const Cards = React.memo(function Cards({ list }) {
  return (
    <div className="grid">
      {list.map((t) => (
        <a key={t.id} href={href(t)} className="card">
          <Icon t={t} />
          <b>{t.name}</b>
          <span>{t.desc}</span>
        </a>
      ))}
    </div>
  );
});
function Home({ route }) {
  let [q, set] = useState(""),
    [group, filter] = useState(-1),
    [recent, update] = useState([]),
    input = useRef(),
    [active, highlight] = useState(0);
  useEffect(() => {
    const saved = read("recent", []);
    if (Array.isArray(saved) && saved.length) update(saved);
  }, []);
  const terms = q
    .toLowerCase()
    .replace(/\d+\s*kb/g, "")
    .replace(/\b(under|to|below|less than|free|online)\b/g, "")
    .trim()
    .split(/\s+/)
    .map((term) => term.replace("compressor", "compress"));
  const match = q
    ? tools.filter((t) => {
        const text = (t.name + " " + t.desc + " " + groups[t.g]).toLowerCase();
        return terms.every((term) => text.includes(term));
      })
    : [];
  useEffect(() => {
    function focus(e) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        e.preventDefault();
        input.current.focus();
      }
    }
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);
  useEffect(() => {
    if (route === "transfer") {
      set("");
      requestAnimationFrame(() =>
        document
          .getElementById("transfer")
          ?.scrollIntoView({ block: "center" }),
      );
    } else if (route.startsWith("group")) {
      filter(+route.slice(5));
      requestAnimationFrame(() =>
        document.getElementById("directory")?.scrollIntoView(),
      );
    } else {
      set("");
      filter(-1);
      scrollTo(0, 0);
    }
  }, [route]);
  let found = match.slice(0, 6);
  function url(t) {
    let kb = q.match(/(\d+)\s*kb/i);
    const size = Number(kb?.[1]);
    if (t.index === 6 && size === 200) return target.path;
    const landing = sizePages.find((p) => p.kb === size &&
      (p.t.index === t.index || ([24, 54].includes(t.index) && p.t.index === 54)));
    return landing?.path || href(t) + (kb && [6, 24, 54].includes(t.index) ? "?kb=" + kb[1] : "");
  }
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <Art />
          <h1>Free online PDF, image &amp; everyday tools</h1>
          <p>Merge PDFs, compress photos, resize images, format text and calculate everyday values. No sign-up required; tool inputs are processed in your browser.</p>
          <div className="finder" data-shadow="box">
            <Search />
            <input
              aria-label="Search tools"
              placeholder="Search 99+ tools"
              ref={input}
              value={q}
              onChange={(e) => {
                set(e.target.value);
                highlight(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") set("");
                if (e.key === "Enter" && found[active])
                  location.assign(url(found[active]));
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  highlight(
                    (active + (e.key === "ArrowDown" ? 1 : -1) + found.length) %
                      (found.length || 1),
                  );
                }
              }}
            />
            {q ? (
              <button aria-label="Clear search" onClick={() => set("")}>
                <X />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
            {q && (
              <div className="matches">
                {found.length
                  ? found.map((t, i) => (
                      <a
                        key={t.id}
                        data-active={i === active}
                        href={url(t)}
                        onMouseEnter={() => highlight(i)}
                      >
                        <Icon t={t} />
                        {t.name}
                        <small>{groups[t.g]}</small>
                      </a>
                    ))
                  : "No matches. Try “image” or “convert”."}
              </div>
            )}
          </div>
        </div>
      </div>
      <main>
        {recent.length > 0 && (
          <section className="recent">
            <h2>
              Recent
              <button
                onClick={() => {
                  store("recent", []);
                  update([]);
                }}
              >
                Clear
              </button>
            </h2>
            <div className="history-links">
              {recent
                .map(byId)
                .filter(Boolean)
                .map((t) => (
                  <a key={t.id} href={href(t)}>
                    <Icon t={t} />
                    {t.name}
                  </a>
                ))}
            </div>
          </section>
        )}
        <section className="popular">
          <h2>
            Popular tools
            <a
              href="#group-1"
              onClick={() => {
                filter(-1);
                document.getElementById("directory")?.scrollIntoView();
              }}
            >
              All tools
            </a>
          </h2>
          <Cards list={popular} />
        </section>
        <div className="size-link">
          <a href={target.path}>Compress PDF to 200KB</a>
          <a href="/passport-photo-maker/">Passport photo maker</a>
          {sizePages.map((s) => (
            <a href={s.path} key={s.id}>{s.heading}</a>
          ))}
          <a href="/how-to-reduce-pdf-size/">PDF size guide</a>
        </div>
        <Transfer />
        <section id="directory">
          <div className="filters">
            {["All tools", ...groups].map((v, i) => (
              <button
                key={v}
                aria-pressed={i === group + 1}
                onClick={() => {
                  filter(i - 1);
                  location.hash = "group" + (i - 1);
                }}
              >
                {v}
                <span>
                  {i ? toolsByGroup[i - 1].length : "99+"}
                </span>
              </button>
            ))}
          </div>
          {groups.map(
            (name, g) =>
              (group === -1 || group === g) && (
                <section key={g}>
                  <h2>
                    <a href={categoryPages[g].path}>{name} tools</a>
                  </h2>
                  <Cards list={toolsByGroup[g]} />
                </section>
              ),
          )}
        </section>
        <section className="faq">
          <h2>Frequently asked questions</h2>
          <Accordion type="single" collapsible>
            {[
              [
                "Where do my files go?",
                "Our 99+ tools process your inputs in this browser. Only Send a file uploads a file when you request a code. Recent tools stores the names of tools you open on this device.",
              ],
              [
                "How does file transfer work?",
                "Upload up to 10 MB. Open toolkit99 on your other device and enter the code under Receive with code. Anyone with site access and the code can redeem it once. Files are removed on retrieval. Unclaimed transfers expire in 10 minutes and are cleaned up automatically or on later requests.",
              ],
              [
                "Can I compress a PDF to exactly 200 KB?",
                "The compressor aims for a size limit. Balanced and Smallest render pages as images, so links and selectable text are lost. Keep text retains the original page content but may save fewer bytes.",
              ],
              [
                "How can I clear my recent tools?",
                "Select Clear beside Recent on the homepage to remove the list from this browser.",
              ],
            ].map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
    </>
  );
}
function Tool({ page }) {
  const t = page.t,
    fixed = page === target || page.kb != null;
  const [progress, report] = useState("");
  const n = t.index,
    isFile = n < 55,
    multi = [0, 9, 10, 50].includes(n),
    text = n >= 55 && n < 88 && ![74, 75, 78, 80].includes(n);
  const [files, setFiles] = useState([]),
    [str, type] = useState(""),
    [p, params] = useState(t.params.map((f, i) => (i === 0 && page.kb ? String(page.kb) : f.value))),
    [sig, sign] = useState(null),
    [out, result] = useState(null),
    [busy, wait] = useState(false),
    [err, error] = useState("");
  useEffect(() => {
    const kb = new URLSearchParams(location.search).get("kb");
    if (
      !fixed &&
      [6, 24, 54].includes(n) &&
      kb &&
      /^\d{1,6}$/.test(kb) &&
      Number(kb) > 0
    )
      params((old) => [kb, ...old.slice(1)]);
    if (n === 6) import("./pdf").then((m) => m.warmPDF()).catch(() => {});
    if (n === 24 || n === 54) import("./images").catch(() => {});
  }, [n, fixed]);
  function reset() {
    result(null);
    error("");
  }
  function change(f) {
    reset();
    setFiles(f);
  }
  useEffect(() => {
    scrollTo(0, 0);
    store(
      "recent",
      [t.id, ...read("recent", []).filter((v) => v !== t.id)].slice(0, 4),
    );
  }, []);
  async function run(e) {
    e.preventDefault();
    reset();
    report("Preparing…");
    wait(true);
    document.documentElement.dataset.working = "yes";
    try {
      if (isFile && !files.length) throw Error("Select a file first.");
      let value =
        n < 24
          ? await (await import("./pdf")).pdfTool(t, p, files, sig, report)
          : isFile
            ? await (await import("./images")).images(t, p, files, report)
            : await (await import("./compute")).compute(n, p, str);
      result(typeof value === "object" ? value : { text: String(value) });
      toast("Result ready");
      requestAnimationFrame(() =>
        document
          .querySelector("#result")
          ?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
      );
    } catch (e) {
      error(e.message?.slice(0, 190) || "Check the input and try again.");
    } finally {
      delete document.documentElement.dataset.working;
      wait(false);
    }
  }

  return (
    <main className="tool">
      <Breadcrumb category={groups[t.g]} categoryIndex={t.g} current={page.heading} />
      <div className="title">
        <h1>{page.heading}</h1>
        <p>
          {page === target
            ? "Check the file size and shrink a PDF for a strict 200KB limit."
            : page.kb || page.id === "passport-photo-20kb"
              ? page.note
              : t.desc}
        </p>
      </div>
      <form onSubmit={run}>
        <fieldset disabled={busy}>
          {isFile && (
            <>
              <Drop
                compact={!!files.length}
                accept={n >= 24 || n === 9 || n === 10 ? "image/*" : ".pdf"}
                multiple={multi}
                onFiles={(f) =>
                  change(multi ? [...files, ...f] : f.slice(0, 1))
                }
              />
              <FileList files={files} change={change} disabled={busy} />
            </>
          )}
          {n === 6 && files.length > 0 && (
            <small className="byte-note">
              {files[0].size.toLocaleString("en-US")} bytes ·{" "}
              {files[0].size < Number(p[0]) * 1000
                ? "Already under the limit"
                : "Above or at the limit"}
            </small>
          )}
          {n === 6 && !fixed && (
            <small>
              Submitting an application?{" "}
              <a href={target.path}>Use the 200KB size check</a>
            </small>
          )}
          {n === 0 && (
            <small>
              Pages merge in the order shown. Add at least two PDFs.
            </small>
          )}
          {n === 6 && (
            <small>
              Balanced and Smallest turn pages into images. Choose Keep text to
              retain selectable text. Size targets are approximate.
            </small>
          )}
          {[24, 54].includes(n) && (
            <small>
              JPEG output. Dimensions may shrink to meet your target.
            </small>
          )}
          {text && (
            <textarea
              required
              placeholder="Enter or paste text here"
              aria-label="Input"
              value={str}
              onChange={(e) => {
                reset();
                type(e.target.value);
              }}
            />
          )}
          <div className="fields">
            {t.params.map((f, i) => {
              if (fixed && i === 0) return null;
              let Input = f.choices
                ? "select"
                : n === 82
                  ? "textarea"
                  : "input";
              return (
                <label key={i}>
                  {f.label}
                  <Input
                    value={p[i]}
                    type={f.type}
                    step="any"
                    required={
                      !(
                        n === 15 ||
                        (n === 87 && i === 1) ||
                        (n === 61 && i === 1)
                      )
                    }
                    onChange={(e) => {
                      reset();
                      params(p.map((v, j) => (i === j ? e.target.value : v)));
                    }}
                  >
                    {f.choices?.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </Input>
                </label>
              );
            })}
          </div>
          {n === 14 && (
            <Signature
              change={(value) => {
                reset();
                sign(value);
              }}
            />
          )}
          {err && <div role="alert">{err}</div>}
          <Button className="run" aria-live="polite" aria-busy={busy}>
            {busy ? (
              progress
            ) : (
              <>
                <Play />
                {n === 0
                  ? "Merge PDFs"
                  : t.g === 3
                    ? "Calculate"
                    : t.g === 4
                      ? "Convert"
                      : n === 81
                        ? "Generate speech"
                        : n >= 55
                          ? "Run tool"
                          : t.name}
              </>
            )}
          </Button>
        </fieldset>
      </form>
      {out && (
        <motion.div
          id="result"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {out.blob ? (
            <DownloadFile result={out} />
          ) : out.compare ? (
            <Comparison files={out.compare} />
          ) : (
            <div className="output">
              <pre>{out.text || "Empty result"}</pre>
              <CopyButton value={out.text} />
            </div>
          )}
          <Button
            variant="outline"
            onClick={() => {
              change([]);
              type("");
              sign(null);
              if (n === 14) location.reload();
            }}
          >
            Start over
          </Button>
        </motion.div>
      )}
      <small className="privacy">
        <ShieldCheck />
        Processed locally on this device
      </small>
      <Help page={page} />
    </main>
  );
}

export function App({ path }) {
  const page = byPath(path) || notFound;
  const [route, set] = useState("");
  useEffect(() => {
    const go = () => {
      let raw = location.hash.slice(1),
        [id, size] = raw.split("/");
      const old = byId(id);
      if (old) {
        location.replace(
          old.index === 6 && size === "200"
            ? target.path
            : href(old) + (size && /^\d+$/.test(size) ? "?kb=" + size : ""),
        );
        return;
      }
      set(raw);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <DotBackground />
      <Header />
      {page.t ? (
        <Tool page={page} />
      ) : page === home ? (
        <Home route={route} />
      ) : page.g != null ? (
        <main className="category">
          <a href="/#group-1">All tools</a>
          <h1>{page.heading}</h1>
          <p>{page.description}</p>
          {page.g === 0 && (
            <a className="pdf-shortcut" href={target.path}>
              Compress PDF to 200KB
            </a>
          )}
          <Cards list={toolsByGroup[page.g]} />
        </main>
      ) : (
        <Article page={page} />
      )}
      <Footer />
      <ToastStack />
    </MotionConfig>
  );
}
if (!import.meta.env.SSR) {
  const path = location.pathname
    .replace(/index\.html$/, "")
    .replace(/\/?$/, "/");
  const root = document.getElementById("root");
  const app = <App path={path} />;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else {
    createRoot(root).render(app);
    document.title = (byPath(path) || notFound).title;
  }
}



