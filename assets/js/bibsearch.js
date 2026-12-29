import { highlightSearchTerm } from "./highlight-search-term.js";

const input = document.getElementById("bibsearch");
const status = document.getElementById("bib-status");
const clear = document.getElementById("bib-clear");
const selector = ".publications-index ol.bibliography > li";
const entries = Array.from(document.querySelectorAll(selector), (item) => ({
  item,
  text: item.textContent.replace(/\s+/g, " ").toLowerCase(),
}));
const years = document.querySelectorAll(".publications-index h2.bibliography");

function filterItems() {
  const search = input.value.trim().toLowerCase();
  let count = 0;
  for (const { item, text } of entries) {
    item.hidden = !text.includes(search);
    if (!item.hidden) count++;
  }
  for (const year of years) {
    const papers = year.nextElementSibling;
    year.hidden = papers.hidden = !papers.querySelector("li:not([hidden])");
  }

  // Highlighting is optional; the search itself also works across markup boundaries.
  highlightSearchTerm({ search, selector });
  if (!search) {
    status.textContent = "";
  } else if (document.documentElement.lang === "zh-Hans") {
    status.textContent = count ? `共 ${count} 篇论文` : "未找到匹配的论文。";
  } else {
    status.textContent = count ? count + (count === 1 ? " publication" : " publications") : "No matching publications.";
  }
  clear.hidden = !search;
}

function followHash() {
  let hash = location.hash.slice(1);
  try {
    hash = decodeURIComponent(hash);
  } catch {
    // A literal percent in an old search URL is not a URI escape.
  }
  const target = hash && document.getElementById(hash);
  input.value = target ? "" : hash;
  filterItems();
  if (target && target.classList.contains("publication-anchor")) {
    target.scrollIntoView({ block: "start" });
  }
}

function updateSearch() {
  // A previous paper's fragment must not suppress a later jump to the same paper.
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  filterItems();
}

input.addEventListener("input", updateSearch);
clear.addEventListener("click", () => {
  input.value = "";
  updateSearch();
  input.focus();
});
window.addEventListener("hashchange", followHash);
followHash();
