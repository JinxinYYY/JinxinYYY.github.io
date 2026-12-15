import { ProfileLinks } from "./ProfileLinks";

export function Misc() {
  return (
    <section className="wrap page" id="misc">
      <h1>Misc</h1>
      <h2 className="group-title">Personal interests</h2>
      <div className="personal-interests">
        <p>
          I’m interested in religious studies. When I was 19, I took refuge in the Three Jewels
          at Wenshu Monastery in Chengdu.
        </p>
        <p>
          I also enjoy learning about BaZi (<span lang="zh-Hans">八字</span>), a traditional Chinese
          form of divination. I’m particularly drawn to the Ziping (<span lang="zh-Hans">子平</span>)
          and Mangpai (<span lang="zh-Hans">盲派</span>) schools.
        </p>
        <p>Another interest of mine is trading options on U.S. stocks.</p>
      </div>
      <h2 className="group-title">Contact &amp; profiles</h2>
      <ProfileLinks expanded />
    </section>
  );
}
