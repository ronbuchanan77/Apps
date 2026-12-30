// One list drives every page. To add an app, add an entry here.
const APPS = [
  {
    id: "investment-tracker", repo: "InvestmentTracker", name: "Investment Tracker",
    question: "Where do we stand this month?",
    line: "Household net worth across every bank, brokerage and pension, updated once a month.",
    version: "1.2.2", mb: 4.4, os: "macOS 26", chip: "Apple silicon and Intel", open: true,
    note: "The first time you open it, macOS will block it. Go to System Settings, Privacy & Security, and click Open Anyway. You only do this once.",
    alt: "Investment Tracker showing net worth over twenty years",
  },
  {
    id: "loonietracker", repo: "LoonieTracker", name: "LoonieTracker",
    question: "Where did it all go?",
    line: "Reads your Scotiabank PDF statements and sorts every purchase. Never goes online.",
    version: "1.0.1", mb: 5.8, os: "macOS 14", chip: "Apple silicon and Intel", open: true,
    alt: "LoonieTracker showing three months of spending by category",
  },
  {
    id: "maplenest", repo: "MapleNest", name: "MapleNest",
    question: "Will our money last?",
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

// Prototype only: "?six" or "#six" adds stand-ins, to see how each page grows.
if (/six/.test(location.search + location.hash)) {
  for (let n = 4; n <= 6; n++) APPS.push({
    id: "app-" + n, name: "App " + n, question: "What will you make next?",
    line: "A stand-in, to show where a future app would go.", mb: [3.6, 4.9, 2.2][n - 4], placeholder: true,
  });
}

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
