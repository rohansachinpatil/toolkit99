import { VoiceNote, ContextMeter } from "./Bencho";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Copy,
  X,
  CircleCheck,
  FileUp,
  Download,
  Trash2,
  ChevronUp,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Compare } from "./Compare";
export const size = (n) =>
  n >= 1000000
    ? (n / 1000000).toFixed(2) + " MB"
    : (n / 1000).toFixed(1) + " KB";
export function toast(title) {
  window.dispatchEvent(new CustomEvent("notice", { detail: title }));
}
export function ToastStack() {
  const [items, set] = useState([]),
    [open, expand] = useState(false);
  function dismiss(id) {
    set((old) => old.filter((t) => t.id !== id));
  }
  useEffect(() => {
    function add(e) {
      let id = performance.now();
      set((old) => [{ id, title: e.detail }, ...old].slice(0, 3));
      setTimeout(() => dismiss(id), 3800);
    }
    window.addEventListener("notice", add);
    return () => window.removeEventListener("notice", add);
  }, []);
  return (
    <div
      className="stack"
      aria-live="polite"
      onPointerEnter={() => expand(true)}
      onPointerLeave={() => expand(false)}
    >
      <AnimatePresence>
        {items.map(({ title, id }, i) => (
          <motion.div
            className="notice"
            key={id}
            style={{ zIndex: 3 - i }}
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: 1,
              y: -i * (open ? 62 : 10),
              scale: open ? 1 : 1 - i * 0.05,
            }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            <CircleCheck />
            {title}
            <button onClick={() => dismiss(id)} aria-label="Dismiss">
              <X />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
export function CopyButton({ value }) {
  return (
    <Button
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          toast("Copied to clipboard");
        } catch {
          toast("Select the text to copy manually");
        }
      }}
    >
      <Copy />
      Copy
    </Button>
  );
}
export function Signature({ change }) {
  const [signed, fold] = useState(false),
    [lines, set] = useState([]),
    [clearing, rewind] = useState(false);
  const last = useRef(null),
    timer = useRef(),
    ink = useRef([]);
  useEffect(() => () => clearTimeout(timer.current), []);
  function mark(e, start = false) {
    let r = e.currentTarget.getBoundingClientRect(),
      x = ((e.clientX - r.left) * 300) / r.width,
      y = ((e.clientY - r.top) * 180) / r.height,
      t = performance.now(),
      prev = last.current;
    if (start) {
      clearTimeout(timer.current);
      change(null);
      e.currentTarget.setPointerCapture(e.pointerId);
      prev = { x: x - 0.1, y, t, w: 3 };
    }
    if (!prev) return;
    let speed = Math.hypot(prev.x - x, prev.y - y) / Math.max(1, t - prev.t),
      w = prev.w * 0.65 + 0.35 * Math.max(1.4, 4.8 - 2 * speed);
    ink.current.push({ x1: prev.x, y1: prev.y, x2: x, y2: y, strokeWidth: w });
    last.current = { x, y, t, w };
    set([...ink.current]);
  }
  function finish() {
    if (!last.current) return;
    last.current = null;
    const el = document.createElement("canvas");
    el.width = 900;
    el.height = 540;
    let ctx = el.getContext("2d");
    ctx.scale(3, 3);
    ctx.lineCap = "round";
    for (let l of ink.current) {
      ctx.beginPath();
      ctx.lineWidth = l.strokeWidth;
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
    }
    change(el.toDataURL());
    timer.current = setTimeout(() => fold(true), 1500);
  }
  function clear() {
    clearTimeout(timer.current);
    change(null);
    fold(false);
    rewind(true);
    let n = Math.ceil(ink.current.length / 24);
    function tick() {
      ink.current.splice(-n);
      set([...ink.current]);
      if (ink.current.length) timer.current = setTimeout(tick, 16);
      else rewind(false);
    }
    tick();
  }
  return (
    <div className="pad">
      <motion.div
        animate={{ width: signed ? 128 : 300, height: signed ? 44 : 180 }}
      >
        {signed ? (
          <button onClick={clear}>
            <Check />
            Signed
          </button>
        ) : (
          <>
            <svg
              viewBox="0 0 300 180"
              aria-label="Draw signature"
              onPointerDown={(e) => !clearing && mark(e, true)}
              onPointerMove={(e) => mark(e)}
              onPointerUp={finish}
              onPointerCancel={finish}
            >
              <path d="M28 128H272" stroke="#cbd0dc" />
              <text x="150" y="155" fill="#667085" textAnchor="middle">
                Sign here
              </text>
              {lines.map((l, i) => (
                <line key={i} {...l} stroke="#101522" strokeLinecap="round" />
              ))}
            </svg>
            {lines.length > 0 && (
              <button className="clear" onClick={clear}>
                Clear
              </button>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
export function Drop({
  accept,
  multiple,
  onFiles,
  compact = false,
  disabled = false,
}) {
  let [over, set] = useState(false);
  return (
    <label
      className={"drop " + (compact ? "mini " : "") + (over ? "over" : "")}
      onDragOver={(e) => {
        e.preventDefault();
        set(true);
      }}
      onDragLeave={() => set(false)}
      onDrop={(e) => {
        e.preventDefault();
        set(false);
        if (!disabled) onFiles([...e.dataTransfer.files]);
      }}
    >
      <input
        type="file"
        disabled={disabled}
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          if (e.target.files.length) onFiles([...e.target.files]);
          e.target.value = "";
        }}
      />
      <span className="upload-icon">
        <FileUp />
      </span>
      <strong>
        {compact ? "Choose a file" : multiple ? "Select files" : "Select file"}
      </strong>
      <span>
        {compact
          ? accept
            ? "or drop files here"
            : "or drop it here · Up to 10 MB"
          : "or drop " + (multiple ? "files" : "a file") + " here"}
      </span>
    </label>
  );
}
function useUrl(file) {
  let [url, set] = useState("");
  useEffect(() => {
    if (file) {
      let u = URL.createObjectURL(file);
      set(u);
      return () => URL.revokeObjectURL(u);
    }
  }, [file]);
  return url;
}
export function Comparison({ files }) {
  const a = useUrl(files[0]),
    b = useUrl(files[1]),
    box = useRef(),
    [w, set] = useState(260);
  useEffect(() => {
    let obs = new ResizeObserver(([e]) => set(e.contentRect.width));
    obs.observe(box.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={box}>
      <Compare
        w={w}
        h={Math.min(380, w * 0.75)}
        before={<img alt="Before" src={a} />}
        after={<img alt="After" src={b} />}
      />
    </div>
  );
}
export function DownloadFile({ result }) {
  let url = useUrl(result.blob);
  return (
    <div className="output">
      {result.blob.type === "audio/wav" && url && (
        <VoiceNote url={url} blob={result.blob} />
      )}
      {result.preview ? (
        <Comparison files={result.preview} />
      ) : (
        result.blob.type.startsWith("image/") && <img alt="Result" src={url} />
      )}
      <div className="row">
        <div>
          <b>{result.name}</b>
          <small>
            {size(result.blob.size)} {result.note}
          </small>
        </div>
        <Button asChild>
          <a
            href={url}
            download={result.name}
            onClick={() => toast("Download started")}
          >
            <Download />
            Download
          </a>
        </Button>
      </div>
    </div>
  );
}
export function FileList({ files, change, disabled }) {
  return files.map((file, i) => (
    <div className="row" key={i}>
      <div>
        <b>{file.name}</b>
        <small>{size(file.size)}</small>
      </div>
      {[-1, 1].map(
        (d) =>
          files[i + d] && (
            <button
              key={d}
              disabled={disabled}
              aria-label={d === 1 ? "Move down" : "Move up"}
              onClick={() => {
                let f = [...files];
                f.splice(i, 1);
                f.splice(i + d, 0, file);
                change(f);
              }}
            >
              {d === 1 ? <ChevronDown /> : <ChevronUp />}
            </button>
          ),
      )}
      <button
        disabled={disabled}
        aria-label="Remove file"
        onClick={() => change(files.filter((_, n) => n !== i))}
      >
        <Trash2 />
      </button>
    </div>
  ));
}
export function Transfer() {
  let [code, set] = useState(""),
    [pin, enter] = useState(""),
    [busy, wait] = useState(false),
    [err, error] = useState(""),
    [file, save] = useState(null),
    [out, receive] = useState(null);
  async function submit(send) {
    wait(true);
    error("");
    try {
      let r = import.meta.env.VERCEL_TRANSFER
        ? await (await import("./lib/transfer.js")).transfer(send ? file : pin)
        : await fetch("/api/" + (send ? "send" : "receive"), {
            method: "POST",
            headers: {
              "x-toolkit": "file",
              ...(send ? { "x-name": encodeURIComponent(file.name) } : {}),
            },
            body: send ? file : pin,
          });
      if (!r.ok) throw Error((await r.text()).slice(0, 100));
      if (send) {
        let id = await r.text();
        if (!/^\d{6}$/.test(id)) throw Error("Transfer not available.");
        set(id);
        save(null);
      } else {
        if (!r.headers.get("x-name")) throw Error("Transfer not available.");
        receive({
          blob: await r.blob(),
          name: decodeURIComponent(r.headers.get("x-name")),
        });
        enter("");
      }
    } catch (e) {
      error(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <section id="transfer">
      <div className="intro">
        <h2>Send a file</h2>
        <p>
          Use a six-digit code to move a file between devices. It expires in 10
          minutes.
        </p>
      </div>
      <Tabs defaultValue="send" onValueChange={() => error("")}>
        <TabsList>
          <TabsTrigger value="send" disabled={busy}>
            Send file
          </TabsTrigger>
          <TabsTrigger value="get" disabled={busy}>
            Receive with code
          </TabsTrigger>
        </TabsList>
        <TabsContent value="send">
          {code ? (
            <>
              <div className="code">
                {code}
                <CopyButton value={code} />
              </div>
              <button onClick={() => set("")}>Send another file</button>
            </>
          ) : file ? (
            <>
              <ContextMeter bytes={file.size} />
              <FileList
                files={[file]}
                disabled={busy}
                change={() => save(null)}
              />
              <Button disabled={busy} onClick={() => submit(true)}>
                {busy ? "Uploading…" : "Upload & get code"}
              </Button>
            </>
          ) : (
            <Drop
              compact
              onFiles={([f]) => {
                error("");
                if (f?.size > 0 && f.size <= 10485760) save(f);
                else error("Choose a nonempty file up to 10 MB.");
              }}
            />
          )}
        </TabsContent>
        <TabsContent value="get">
          {out ? (
            <>
              <DownloadFile result={out} />
              <button onClick={() => receive(null)}>Receive another</button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(false);
              }}
            >
              <input
                inputMode="numeric"
                placeholder="••••••"
                aria-label="Six-digit code"
                value={pin}
                onChange={(e) =>
                  enter(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
              />
              <Button disabled={busy || pin.length !== 6}>
                {busy ? "Receiving…" : "Get my file"}
              </Button>
            </form>
          )}
        </TabsContent>
        {err && <div role="alert">{err}</div>}
      </Tabs>
    </section>
  );
}
