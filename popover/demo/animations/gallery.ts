import "./animations.css";

import { load, slugs } from "./registry.ts";
import { mount } from "./stage.ts";

/**
 * ./index.html: all the animations playing on one page, for working on them (not part of the built site).
 *
 *   ?only=tooltip          one animation, large
 *   ?only=tooltip&t=1.5    paused at 1.5s of its timeline (for screenshots)
 *   ?speed=0.4             speed of all of them (1 = normal)
 */
const query = new URLSearchParams(location.search);
const only = query.get("only");
const time = query.get("t");
const speed = Number(query.get("speed")) || 1;

const gallery = document.querySelector<HTMLElement>(".anim-gallery")!;
if (only) gallery.style.gridTemplateColumns = "minmax(0, 640px)";

for (const slug of slugs.filter((slug) => !only || slug === only)) {
  const figure = document.createElement("figure");
  figure.innerHTML = `<div class="anim-stage"></div><figcaption></figcaption>`;
  gallery.append(figure);
  const caption = figure.querySelector("figcaption")!;
  try {
    const animation = await load(slug);
    const { tl } = mount(
      figure.querySelector<HTMLElement>(".anim-stage")!,
      animation,
      speed,
    );
    caption.innerHTML = `<a href="?only=${slug}"><strong>${slug}</strong></a> (${tl.duration().toFixed(1)}s): `;
    caption.append(animation.caption);
    if (time !== null) tl.pause(Number(time));
  } catch (error) {
    caption.textContent = `${slug}: ${error}`;
    caption.style.color = "#d93025";
    console.error(slug, error);
  }
}

document.body.dataset.ready = "1";
