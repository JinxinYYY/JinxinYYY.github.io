import { ProfileLinks } from "./ProfileLinks";

export function Misc() {
  return (
    <section className="wrap page" id="misc">
      <h1>Misc</h1>
      <h2 className="group-title">Personal interests</h2>
      <div className="personal-interests">
        <p>
          I’m interested in religious studies, particularly Tibetan Buddhism, the broader Mahāyāna
          tradition, Theravāda Buddhism, and Hinduism. I took refuge in the Three Jewels at Wenshu
          Monastery in Chengdu when I was 19.
        </p>
        <p>
          I also enjoy learning about BaZi (<span lang="zh-Hans">八字</span>), a traditional Chinese
          form of divination. I’m particularly drawn to the Ziping (<span lang="zh-Hans">子平</span>)
          and Mangpai (<span lang="zh-Hans">盲派</span>) schools.
        </p>
        <p>
          I trade options on U.S. stocks and study how different options strategies perform as
          volatility changes and expiration approaches.
        </p>
        <p>
          If you’d like to chat about any of these topics or my{" "}
          <a href="/#research-interests">current research interests</a>, I’d love to hear from you!
        </p>
      </div>
      <h2 className="group-title">Contact &amp; profiles</h2>
      <ProfileLinks expanded />
    </section>
  );
}
