import { demos } from "./demos.ts";

// homepage: the table of the demos, from the registry
document.querySelector("#demos tbody")!.innerHTML = demos
  .map(
    (demo, i) => `
<tr>
  <td><strong>${i + 1}. ${demo.title}</strong><br /><small></small></td>
  <td><a href="./demo/react/${demo.slug}.html" class="gcp-css" data-testid="react-${demo.slug}">React</a></td>
  <td><a href="./demo/vanilla/${demo.slug}.html" class="gcp-css" data-testid="vanilla-${demo.slug}">Native JS</a></td>
</tr>`,
  )
  .join("");

document.querySelectorAll("#demos tbody small").forEach((small, i) => {
  small.textContent = demos[i].summary;
});
