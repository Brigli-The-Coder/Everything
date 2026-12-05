/* ============================================================
   NDRYSHO VETËM KËTË LISTË.
   - url   : linku i GitHub Pages ku do të dërgojë karta
   - image : imazhi preview (në të njëjtin folder me index.html)
   Nëse imazhi nuk ekziston, shfaqet automatikisht një ikonë QR placeholder.
   ============================================================ */
const ITEMS = [
  {
    title: "SmileSync QR Code",
    desc: "QR code për klinikat dentare të SmileSync.",
    url: "https://brigli-the-coder.github.io/SmileSync-Qr-Code/",
    image: "./smilesync-qr.jpg",
    accent: "#19c3c0"
  },
  {
    title: "StaffLinker NFC & QR Code",
    desc: "Kartë me NFC dhe QR për profilin e stafit.",
    url: "https://brigli-the-coder.github.io/Stafflinker-qr-and-nfc/",
    image: "./stafflinker-nfc-qr.jpg",
    accent: "#ff9a3c"
  },
  {
    title: "StaffLinker QR Code pa tavolina",
    desc: "QR i përgjithshëm për lokalin, pa numra tavolinash.",
    url: "https://brigli-the-coder.github.io/Stafflinker-no-table/",
    image: "./stafflinker-qr-no-tables.jpg",
    accent: "#ffb35c"
  },
  {
    title: "StaffLinker QR Code me tavolina",
    desc: "Një QR për çdo tavolinë të lokalit.",
    url: "https://brigli-the-coder.github.io/Stafflinker-qr-code-with-tables/",
    image: "./stafflinker-qr-with-tables.jpg",
    accent: "#ff7a59"
  },
  {
    title: "QR Code me logo",
    desc: "QR code me logon tënde në qendër.",
    url: "https://brigli-the-coder.github.io/Qr-code-logo/",
    image: "./qr-with-logo.jpg",
    accent: "#7d8bff"
  },
  {
    title: "QR Code i thjeshtë",
    desc: "QR code normal, pa logo dhe pa shtesa.",
    url: "https://brigli-the-coder.github.io/Qr-code-thjesht/",
    image: "./qr-normal.jpg",
    accent: "#dfe5f2"
  }
];

/* ---------- Kodi më poshtë nuk ka nevojë të ndryshohet ---------- */

function placeholderSvg(color) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="' + color + '" stroke-width="7">' +
    '<rect x="8" y="8" width="30" height="30" rx="4"/><rect x="62" y="8" width="30" height="30" rx="4"/>' +
    '<rect x="8" y="62" width="30" height="30" rx="4"/>' +
    '<path d="M62 62h12M86 62h6M62 76v16M76 76h16M76 90h16" stroke-linecap="round"/></svg>';
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function hexToSoft(hex) {
  // version i lehtë i ngjyrës për sfondin e preview
  return hex + "22";
}

function render() {
  const grid = document.getElementById("grid");

  ITEMS.forEach(function (item) {
    const a = document.createElement("a");
    a.className = "card";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "nofollow noopener noreferrer";
    a.style.setProperty("--accent", item.accent);
    a.style.setProperty("--accent-soft", hexToSoft(item.accent));

    const thumb = document.createElement("div");
    thumb.className = "thumb";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "Preview: " + item.title;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      thumb.classList.add("fallback");
      img.src = placeholderSvg(item.accent);
    }, { once: true });
    thumb.appendChild(img);

    const body = document.createElement("div");
    body.className = "body";
    body.innerHTML =
      "<h2></h2><p></p><span class='open'>Hap</span>";
    body.querySelector("h2").textContent = item.title;
    body.querySelector("p").textContent = item.desc;

    a.appendChild(thumb);
    a.appendChild(body);
    // 3D tilt + glow që ndjek kursorin (vetëm me mouse)
    if (window.matchMedia("(hover: hover)").matches) {
      a.addEventListener("pointermove", function (e) {
        const r = a.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        a.classList.add("live");
        a.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
        a.style.setProperty("--rx", ((0.5 - py) * 12).toFixed(2) + "deg");
        a.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        a.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      a.addEventListener("pointerleave", function () {
        a.classList.remove("live");
        a.style.setProperty("--rx", "0deg");
        a.style.setProperty("--ry", "0deg");
      });
    }

    grid.appendChild(a);
  });
}

render();
