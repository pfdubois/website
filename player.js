// Where the video files live. Change this one line if they move (e.g. to a GitHub Release).
var VIDEO_BASE = "https://pfdubois.github.io/bidding-videos/";
var dlg = document.getElementById("player"), vid = document.getElementById("pvideo");

function setHash(name) {
  var next = name ? "#" + name : (location.pathname + location.search);
  if (name && location.hash === "#" + name) return;
  if (!name && !location.hash) return;
  if (history.replaceState) history.replaceState(null, "", next);
}

function openVideo(name, title) {
  if (!dlg.showModal) {
    location.href = VIDEO_BASE + name + ".mp4";
    return;
  }
  document.getElementById("ptitle").textContent = title;
  vid.poster = VIDEO_BASE + name + ".png";
  vid.src = VIDEO_BASE + name + ".mp4";
  dlg.showModal();
  vid.play().catch(function () {});
  setHash(name);
}

function closePlayer() {
  vid.pause();
  vid.removeAttribute("src");
  vid.load();
  if (dlg.open) dlg.close();
  setHash("");
}

document.querySelectorAll("tr[data-video]").forEach(function (row) {
  var name = row.getAttribute("data-video"), a = row.querySelector("a");
  if (!a) return;
  var title = a.textContent;
  a.href = "#" + name;
  a.addEventListener("click", function (e) {
    if (!dlg.showModal) {
      a.href = VIDEO_BASE + name + ".mp4";
      return;
    }
    e.preventDefault();
    openVideo(name, title);
  });
});

function openFromHash() {
  var name = (location.hash || "").replace(/^#/, "");
  if (!name) return;
  var row = document.querySelector('tr[data-video="' + name + '"]');
  if (!row) return;
  var a = row.querySelector("a");
  if (!a) return;
  openVideo(name, a.textContent);
  try { row.scrollIntoView({ block: "center" }); } catch (e) { row.scrollIntoView(); }
}

document.getElementById("pclose").onclick = closePlayer;
dlg.addEventListener("click", function (e) { if (e.target === dlg) closePlayer(); });
dlg.addEventListener("cancel", function (e) { e.preventDefault(); closePlayer(); });
window.addEventListener("hashchange", function () {
  if (location.hash) openFromHash();
  else if (dlg.open) closePlayer();
});
openFromHash();
