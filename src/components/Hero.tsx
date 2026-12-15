import { ProfileLinks } from "./ProfileLinks";

// Interpolate two curves to form a fan of paths. Keep this static across renders.
const paths = Array.from({ length: 33 }, (_, i) => {
  const t = i / 32;
  return "M 12 " + (160 + 50*t)
    + " C 98 " + (162 - 168*t) + " 136 " + (6 + 312*t) + " 234 " + (120 + 75*t)
    + " S 350 " + (332 - 402*t) + " 464 " + (80 + 69*t);
});

function Signal() {
  return (
    <svg className="signal" viewBox="0 0 476 288" fill="none" aria-hidden="true">
      <defs>
        <pattern id="points" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".23" />
        </pattern>
        <linearGradient id="lines">
          <stop stopColor="currentColor" stopOpacity=".12" />
          <stop offset=".28" stopColor="currentColor" stopOpacity=".88" />
          <stop offset=".74" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".26" />
        </linearGradient>
      </defs>
      <rect x="2" y="16" width="472" height="256" fill="url(#points)" />
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="url(#lines)" strokeWidth={i % 8 === 0 ? 1.65 : .85} />
      ))}
      {[0, 16, 32].map(i => (
        <path className="pulse" key={i} d={paths[i]} pathLength="100" stroke="currentColor"
          strokeWidth="7" strokeLinecap="round" strokeDasharray=".01 100"
          style={{ animationDelay: i / 40 + "s" }} />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <div className="wrap" id="home">
      <section className="intro">
        <div>
          <h1>Jinxin Yang</h1>
          <p className="discipline">Electronic and Electrical Engineering</p>
          <p className="school">SWJTU–Leeds Joint School</p>
          <ProfileLinks />
        </div>
        <Signal />
      </section>
      <section className="about">
        <h2>About me</h2>
        <div>
          <p>
            I’m a final-year undergraduate at the SWJTU–Leeds Joint School, where I am advised by{" "}
            <a href="https://scholar.google.com/citations?user=iv1w1DkAAAAJ&hl=zh-CN" target="_blank" rel="noreferrer">
              Prof. Xiangyi Chen
            </a>
            .
          </p>
          <p>Previously, I was a research intern at the University of California, Santa Cruz, working with{" "}
            <a href="https://mohammad-moltafet.github.io/my-website/" target="_blank" rel="noreferrer">
              Prof. Mohammad Moltafet
            </a>{" "}
            and{" "}
            <a href="https://users.soe.ucsc.edu/~hamid/index.html" target="_blank" rel="noreferrer">
              Prof. Hamid Sadjadpour
            </a>
            . From June to August 2026, I was a research intern at the University of California, Irvine, working with{" "}
            <a href="https://sites.google.com/uci.edu/yanning-shen/home" target="_blank" rel="noreferrer">
              Prof. Yanning Shen
            </a>
            .
          </p>
          <p>
            My research interests include wireless networks, stochastic optimization, and machine learning for
            networked systems.
          </p>
        </div>
      </section>
    </div>
  );
}
