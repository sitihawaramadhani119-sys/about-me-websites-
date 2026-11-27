/* ---------- Digital clock ---------- */
function showClock() {
  var now = new Date();
  var clock = document.getElementById("clock");
  clock.innerHTML = now.toLocaleDateString("en-GB") + " | " + now.toLocaleTimeString("en-US");
}
showClock();
setInterval(showClock, 1000);

/* ---------- Menu on small screens ---------- */
function toggleMenu() {
  document.getElementById("smallMenu").classList.toggle("w3-show");
}

/* ---------- Saved settings ---------- */
function saveSetting(name, value) {
  try { localStorage.setItem(name, value); } catch (e) { /* storage blocked */ }
}

function readSetting(name) {
  try { return localStorage.getItem(name); } catch (e) { return null; }
}

/* ---------- Accessibility options ---------- */
var textSize = Number(readSetting("textSize")) || 100;

function applyTextSize() {
  document.documentElement.style.fontSize = textSize + "%";
  document.body.style.fontSize = (15 * textSize / 100) + "px";
}

function changeText(step) {
  textSize = Math.min(150, Math.max(80, textSize + step));
  applyTextSize();
  saveSetting("textSize", textSize);
}

function toggleMode(mode) {
  var isOn = document.body.classList.toggle(mode);
  saveSetting(mode, isOn);
}

applyTextSize();
["contrast", "text-only"].forEach(function (mode) {
  if (readSetting(mode) === "true") {
    document.body.classList.add(mode);
  }
});

/* ---------- Stop other sounds when one starts ---------- */
document.addEventListener("play", function (event) {
  document.querySelectorAll("audio, video").forEach(function (player) {
    if (player !== event.target) {
      player.pause();
    }
  });
}, true);

/* ---------- Responsive image map ---------- */
function resizeMap() {
  var image = document.getElementById("familyImage");
  if (!image || !image.clientWidth) { return; }
  var scale = image.clientWidth / image.naturalWidth;
  document.querySelectorAll("area").forEach(function (area) {
    area.coords = area.dataset.coords.split(",").map(function (n) {
      return Math.round(n * scale);
    }).join(",");
  });
}
window.addEventListener("load", resizeMap);
window.addEventListener("resize", resizeMap);

/* ---------- Search engine ---------- */
var pages = [
  { title: "Home", url: "index.html", words: "welcome introduction purpose hawa motto" },
  { title: "Biodata", url: "biodata.html", words: "birthday ampang kuala lumpur language hobby singing cooking movies journaling laksa badminton skills word excel powerpoint dream" },
  { title: "Education", url: "education.html", words: "school sk smk pandan jaya uitm segamat diploma spm upsr" },
  { title: "Experience", url: "experience.html", words: "class representative medical team pbsm marching competition intern pantai hospital" },
  { title: "Family", url: "family.html", words: "family father mother parents abu bakar rosdah" },
  { title: "Gallery", url: "gallery.html", words: "photo picture friends classmates cousin sabah airport birthday pbsm" },
  { title: "Multimedia", url: "multimedia.html", words: "video audio sound music spotify holiday poster animation" },
  { title: "Links and Contact", url: "links.html", words: "contact email instagram uitm pantai arkib archives w3schools nvda" },
  { title: "Site Map", url: "sitemap.html", words: "sitemap all pages navigation" }
];

function searchSite() {
  var key = document.getElementById("searchBox").value.trim().toLowerCase();
  var list = document.getElementById("results");
  list.innerHTML = "";
  if (key === "") { return; }

  pages.forEach(function (page) {
    if ((page.title + " " + page.words).toLowerCase().indexOf(key) > -1) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = page.url;
      link.textContent = page.title;
      item.appendChild(link);
      list.appendChild(item);
    }
  });

  if (list.children.length === 0) {
    list.textContent = "No results found. Try another word.";
  }
}

if (document.getElementById("searchBox")) {
  document.getElementById("searchBox").value =
    new URLSearchParams(window.location.search).get("q") || "";
  searchSite();
}
