import { ProfileLinks } from "./ProfileLinks";

const spines = [142, 338];
const leaves = [66, 182, 298, 414];

// Each leaf connects two servers to both spines.
function NetworkFabric() {
  return (
    <svg className="fabric" viewBox="0 0 480 252" fill="none" aria-hidden="true">
      <defs>
        <pattern id="fabric-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".2" />
        </pattern>
        <g id="switch" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M-30 -6 -22 -14 H30 L22 -6Z" fill="var(--tint)" />
          <path d="M22 -6 30 -14 V3 L22 11Z" fill="currentColor" />
          <rect x="-30" y="-6" width="52" height="17" rx="2" fill="var(--paper)" />
          <path d="M-24 2h27" strokeWidth="5" strokeDasharray="4 2" />
          <circle cx="14" cy="2" r="1.8" fill="currentColor" />
        </g>
        <g id="server" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M-16 -12 -9 -18 H16 V10 L9 16 H-16Z" fill="var(--tint)" />
          <path d="M9 -12 16 -18 V10 L9 16Z" fill="currentColor" />
          <rect x="-16" y="-12" width="25" height="28" rx="2" fill="var(--paper)" />
          <path d="M-16 -3H9 M-16 6H9 M-12 -7.5h8 M-12 1.5h8 M-12 10.5h8" />
          <path d="M4 -8v1 M4 1v1 M4 10v1" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </defs>
      <rect width="480" height="252" fill="url(#fabric-grid)" />
      <g stroke="currentColor" strokeWidth="1.6" opacity=".45">
        {leaves.map(x => (
          <g key={x}>
            {spines.map(s => <line key={s} x1={s} y1="38" x2={x} y2="132" />)}
            <path d={`M${x - 25} 214 L${x} 132 L${x + 25} 214`} />
          </g>
        ))}
      </g>
      <g stroke="currentColor" strokeLinecap="round" strokeWidth="2.4">
        <path id="route" d="M41 214 L66 132 L142 38 L298 132 L323 214" />
        <use href="#route" className="packet" strokeDasharray="2 560" strokeWidth="7" />
      </g>
      {spines.map(x => <use key={x} href="#switch" transform={`translate(${x} 38) scale(1.15)`} />)}
      {leaves.map(x => (
        <g key={x}>
          <use href="#switch" x={x} y="132" />
          <use href="#server" x={x - 25} y="214" />
          <use href="#server" x={x + 25} y="214" />
        </g>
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
        <NetworkFabric />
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
          <p>Previously, I worked as a research intern with{" "}
            <a href="https://mohammad-moltafet.github.io/my-website/" target="_blank" rel="noreferrer">
              Prof. Mohammad Moltafet
            </a>{" "}
            and{" "}
            <a href="https://users.soe.ucsc.edu/~hamid/index.html" target="_blank" rel="noreferrer">
              Prof. Hamid Sadjadpour
            </a>{" "}
            at UC Santa Cruz and then with{" "}
            <a href="https://sites.google.com/uci.edu/yanning-shen/home" target="_blank" rel="noreferrer">
              Prof. Yanning Shen
            </a>{" "}
            at UC Irvine.
          </p>
        </div>
      </section>
      <section className="about" id="research-interests">
        <h2>Current research interests</h2>
        <div>
          <p>
            I’m currently focused on high-performance networking. I’m especially interested in how
            RDMA and DPDK can help data center networks sustain high throughput while keeping tail latency low.
            My research also spans wireless networks, stochastic optimization, and machine learning for networked systems.
          </p>
        </div>
      </section>
    </div>
  );
}
