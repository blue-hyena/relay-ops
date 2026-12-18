import { guides, titles } from "./guides.mjs";
import {
  IconDatabase,
  IconClock,
  IconAdjustments,
  IconArrowRight,
  IconSend,
  IconAlertTriangle,
} from "@tabler/icons-react";
export default function Guide({ i }) {
  let [q, owner, a, b, c, d, f, g, h, t] = guides[i];
  return (
    <article className="guide">
      <div className="spread">
        <strong>◈ Relay &nbsp; / &nbsp; Operations handbook</strong>
        <small>0{i + 1} &nbsp; / &nbsp; 04</small>
      </div>
      <h1>{titles[i]}</h1>
      <p>
        {q} &nbsp; · &nbsp; Owner — {owner}
      </p>
      <div className="flow">
        {[a, b, c, d].map((s, k) => {
          let Icon = [IconDatabase, IconClock, IconAdjustments, IconSend][k];
          return (
            <section key={s}>
              <Icon />
              <h3>{["Inputs", "When it runs", "Checks", "Results"][k]}</h3>
              {s}
              {k < 3 && <IconArrowRight className="arrow" />}
            </section>
          );
        })}
      </div>
      <div className="failure">
        <section>
          <IconAlertTriangle />
          <h3>{f}</h3>
        </section>
        <section>
          <h3>Safe response</h3>
          {g}
        </section>
        <section>
          <h3>Recovery</h3>
          {h}
        </section>
      </div>
      <div className="try">
        <b>Try it</b> &nbsp; {t}
      </div>
      <footer>
        Relay • Synthetic demo &nbsp; / &nbsp; Actions stay in this browser.
        Reset demo restores the original view.
      </footer>
    </article>
  );
}
