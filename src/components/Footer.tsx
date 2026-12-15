import { ArrowUp } from "lucide-react";

export function Footer() {
  function toTop() {
    document.querySelector<HTMLAnchorElement>(".brand")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }
  return (
    <footer>
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} Jinxin Yang</p>
        <button type="button" onClick={toTop}>Back to top <ArrowUp size={15} /></button>
      </div>
    </footer>
  );
}
