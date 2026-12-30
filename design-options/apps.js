// One list drives every page. To add an app, add an entry here.
const APPS = [
  {
    id: "investment-tracker", repo: "InvestmentTracker", name: "Investment Tracker",
    question: "Where do we stand this month?", topic: "Money", tint: "#c9e3d2",
    before: "To see what your household is worth each month, there's", after: ".",
    line: "Household net worth across every bank, brokerage and pension, updated once a month.",
    version: "1.2.2", mb: 4.4, os: "macOS 26", chip: "Apple silicon and Intel", open: true,
    note: "The first time you open it, macOS will block it. Go to System Settings, Privacy & Security, and click Open Anyway. You only do this once.",
    alt: "Investment Tracker showing net worth over twenty years",
  },
  {
    id: "loonietracker", repo: "LoonieTracker", name: "LoonieTracker",
    question: "Where did it all go?", topic: "Money", tint: "#f5dc94",
    before: "To find out where the money went,", after: "reads your Scotiabank statements and sorts every purchase.",
    line: "Reads your Scotiabank PDF statements and sorts every purchase. Never goes online.",
    version: "1.0.1", mb: 5.8, os: "macOS 14", chip: "Apple silicon and Intel", open: true,
    alt: "LoonieTracker showing three months of spending by category",
  },
  {
    id: "maplenest", repo: "MapleNest", name: "MapleNest",
    question: "Will our money last?", topic: "Money", tint: "#f3c6c0",
    before: "If you're an Ontario couple wondering whether it will last,", after: "works that out year by year.",
    line: "A retirement plan for an Ontario couple, with CPP, OAS and tax worked out year by year.",
    version: "1.1.1", mb: 2.7, os: "macOS 26", chip: "Apple silicon only",
    alt: "MapleNest showing a made-up couple's net worth to age 97",
  },
].map(a => ({
  ...a,
  dmg: `https://github.com/ronbuchanan77/${a.repo}/releases/latest/download/${a.repo}.dmg`,
  page: `https://ronbuchanan77.github.io/${a.repo}/`,
  shot: `img/${a.repo}.webp`, icon: `img/${a.repo}-icon.png`,
}));

// Prototype only: "?six" adds examples, none of them about money, to see how each page grows.
if (/six/.test(location.search + location.hash)) {
  [["Recipe app", "Kitchen", "What's for dinner?", "#f4d3b8", 3.6, "For the kitchen, a", "could go here."],
   ["Garden app", "Garden", "When did we plant those?", "#d9e6b0", 4.9, "For the garden, a", "could go here."],
   ["Reading app", "Books", "What was that book called?", "#d5cdec", 2.2, "And for the books you mean to read, a", "could go here."]]
    .forEach(([name, topic, question, tint, mb, before, after], i) => APPS.push({ id: "app-" + (i + 4), name, topic, question, tint, mb, before, after, placeholder: true,
      line: "An example, to show how a future app would look here." }));
}
const ICON = a => a.icon ? `<img class="icon" src="${a.icon}" alt="">` : `<span class="icon blank" style="background:${a.tint}" aria-hidden="true">${a.name[0]}</span>`;

// A .dmg is no use on a phone, so anywhere but a Mac the button passes the link along.
const IS_MAC = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;
function getButton(a) {
  if (a.placeholder) return "";
  return IS_MAC
    ? `<a class="get" href="${a.dmg}" target="_blank" rel="noopener">Download for Mac</a>`
    : `<button class="get" type="button" data-send="${a.page}" data-name="${a.name}">Send to your Mac</button>`;
}
function moreLink(a) {
  return a.placeholder ? "" : `<a class="more" href="${a.page}" target="_blank" rel="noopener">Full details</a>`;
}
function facts(a) {
  if (a.placeholder) return "";
  return `Version ${a.version}, ${a.mb} MB. Needs ${a.os} or later, ${a.chip}. Free${a.open ? " and open source" : ""}.`;
}
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-send]");
  if (!b) return;
  try {
    if (navigator.share) { await navigator.share({ title: b.dataset.name, url: b.dataset.send }); return; }
  } catch (err) { if (err.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(b.dataset.send); b.textContent = "Link copied"; }
  catch { b.textContent = b.dataset.send.replace("https://", ""); }
  setTimeout(() => (b.textContent = "Send to your Mac"), 4000);
});
