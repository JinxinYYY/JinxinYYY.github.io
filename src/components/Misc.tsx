import { ProfileLinks } from "./ProfileLinks";

export function Misc() {
  return (
    <section className="wrap page" id="misc">
      <h1>Misc</h1>
      <h2 className="group-title">Contact &amp; profiles</h2>
      <ProfileLinks expanded />
    </section>
  );
}
