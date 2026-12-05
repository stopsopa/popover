import { demos } from "./demos.ts";
import { glossary, patterns, useCases } from "./useCases.ts";

// homepage: "Start here" cards, one per tab of the guide (?t= of guide.html, demo/guide.ts)
const cards = [
  {
    title: "Use cases",
    tab: 2,
    count: `${useCases.length} situations`,
    text: "“I need a menu that…”: a situation, its solution, a link to the code.",
  },
  {
    title: "UI components",
    tab: 1,
    count: `${patterns.length} components`,
    text: "Tooltip, toast, dropdown, context menu…: what each is called and what builds it.",
  },
  {
    title: "Glossary",
    tab: 0,
    count: `${glossary.reduce((sum, group) => sum + group.terms.length, 0)} terms`,
    text: "The native features behind it all, with MDN, caniuse and a demo for each.",
  },
];

document.querySelector(".start-cards")!.innerHTML = cards
  .map(
    (card) => `
<a href="./guide.html?t=${card.tab}" class="start-card" data-testid="guide-tab-${card.tab}">
  <strong>${card.title}</strong>
  <small>${card.count}</small>
  <span>${card.text}</span>
</a>`,
  )
  .join("");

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
