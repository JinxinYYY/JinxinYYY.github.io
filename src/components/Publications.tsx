import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const citation = `@article{yang2026status,
  author = {Yang, J. and Moltafet, M. and Sadjadpour, H. R.},
  title = {Status Updating in Two-Way Delay Systems With Preemption},
  journal = {IEEE Communications Letters},
  year = {2026},
  volume = {30},
  pages = {2690--2694},
  doi = {10.1109/LCOMM.2026.3715512}
}`;

function Citation() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <details className="citation">
      <summary>BibTeX</summary>
      <div>
        <button type="button" onClick={copy} aria-live="polite">
          {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
          {status === "copied" ? "Copied" : "Copy BibTeX"}
        </button>
        {status === "manual" && <p role="status">Select and copy the citation below.</p>}
        <pre>{citation}</pre>
      </div>
    </details>
  );
}

export function Publications() {
  return (
    <section className="wrap page" id="publications">
      <h1>Publications</h1>
      <article className="work">
        <p className="kind">Journal article · 2026</p>
        <div>
          <h2>
            <a href="https://ieeexplore.ieee.org/document/11615272" target="_blank" rel="noreferrer">
              Status Updating in Two-Way Delay Systems With Preemption{"\u00A0"}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </h2>
          <p><strong>J. Yang</strong>, M. Moltafet, and H. R. Sadjadpour</p>
          <p className="venue"><em>IEEE Communications Letters</em>, vol. 30, pp. 2690–2694, 2026.</p>
          <a className="doi" href="https://doi.org/10.1109/LCOMM.2026.3715512" target="_blank" rel="noreferrer">
            DOI 10.1109/LCOMM.2026.3715512
          </a>
          <Citation />
        </div>
      </article>
      <article className="work">
        <p className="kind">Patent application</p>
        <div>
          <h2>Energy-Efficient Service Deployment and Delivery Method and System for Edge Computing Networks</h2>
          <p>X. Chen, H. Liu, C. Cheng, Z. Meng, <strong>J. Yang</strong>, Y. Fan, H. Xing, and L. Feng</p>
          <p className="venue">Chinese Invention Patent Application · No. CN 202510971145.4</p>
        </div>
      </article>
    </section>
  );
}
