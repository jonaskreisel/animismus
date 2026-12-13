(function () {
  const DOSTUPNE_DARY = [
    { id: "kaminek", nazev: "Kamínek", typ: "kaminek" },
    { id: "kvetina", nazev: "Květina", typ: "kvetina" },
    { id: "jablko-1", nazev: "Jablko", typ: "jablko" },
    { id: "jablko-2", nazev: "Jablko", typ: "jablko" },
    { id: "mrkev", nazev: "Mrkev", typ: "mrkev" },
    { id: "med", nazev: "Med", typ: "med" },
    { id: "voda", nazev: "Voda", typ: "voda" }
  ];

  // Dočasné uložení jen během aktuálního zobrazení stránky
  let polozeneDary = [];

  function vytvorCssIkonu(typ) {
    switch (typ) {
      case "kaminek":
        return '<span class="dar-ikona ikona-kaminek" aria-hidden="true"></span>';
      case "kvetina":
        return `
          <span class="dar-ikona ikona-kvetina" aria-hidden="true">
            <span class="kvet-okveti"></span>
            <span class="kvet-stred"></span>
          </span>`;
      case "jablko":
        return `
          <span class="dar-ikona ikona-jablko" aria-hidden="true">
            <span class="jablko-listek"></span>
          </span>`;
      case "mrkev":
        return `
          <span class="dar-ikona ikona-mrkev" aria-hidden="true">
            <span class="mrkev-nat"></span>
          </span>`;
      case "med":
        return `
          <span class="dar-ikona ikona-med" aria-hidden="true">
            <span class="med-vicko"></span>
          </span>`;
      case "voda":
        return '<span class="dar-ikona ikona-voda" aria-hidden="true"></span>';
      default:
        return "";
    }
  }

  function vykresliPolozeneDary() {
    const plocha = document.getElementById("svatyne-polozene-dary");
    const akce = document.getElementById("svatyne-akce");
    if (!plocha) return;

    if (polozeneDary.length === 0) {
      plocha.innerHTML = '<p class="svatyne-prazdno">Louka je zatím prázdná. Můžeš položit některý z darů níže.</p>';
      if (akce) akce.hidden = true;
      return;
    }

    if (akce) akce.hidden = false;

    plocha.innerHTML = polozeneDary
      .map(
        (dar, index) => `
          <div class="polozeny-dar" title="${dar.nazev}">
            ${vytvorCssIkonu(dar.typ)}
            <span class="polozeny-dar-nazev">${dar.nazev}</span>
            <button type="button" class="odebrat-dar-btn" data-index="${index}" aria-label="Odebrat dar ${dar.nazev}">×</button>
          </div>
        `
      )
      .join("");
  }

  function inicializujSvatyni() {
    const root = document.getElementById("svatyne-root");
    if (!root) return;

    root.innerHTML = `
      <div class="svatyne-scena" aria-label="Les a louka">
        <div class="scena-nebe"></div>
        <div class="scena-les-zadni">
          <span class="strom s1"></span>
          <span class="strom s2"></span>
          <span class="strom s3"></span>
          <span class="strom s4"></span>
          <span class="strom s5"></span>
          <span class="strom s6"></span>
          <span class="strom s7"></span>
        </div>
        <div class="scena-les-predni">
          <span class="strom p1"></span>
          <span class="strom p2"></span>
          <span class="strom p3"></span>
          <span class="strom p4"></span>
          <span class="strom p5"></span>
        </div>
        <div class="scena-louka">
          <div class="louka-trava t1"></div>
          <div class="louka-trava t2"></div>
          <div class="louka-trava t3"></div>
          <div class="svatyne-misto-daru">
            <div id="svatyne-polozene-dary" class="polozene-dary-grid"></div>
          </div>
        </div>
      </div>

      <div class="svatyne-ovladani">
        <div class="svatyne-hlavicka-daru">
          <span class="eyebrow">Položit dar</span>
          <div id="svatyne-akce" class="svatyne-akce" hidden>
            <button type="button" id="svatyne-odebrat-posledni" class="text-btn">Odebrat poslední</button>
            <button type="button" id="svatyne-vycistit" class="text-btn">Vyčistit vše</button>
          </div>
        </div>

        <div class="dary-nabidka">
          ${DOSTUPNE_DARY.map(
            (dar) => `
              <button type="button" class="dar-tlacitko" data-dar-id="${dar.id}">
                ${vytvorCssIkonu(dar.typ)}
                <span>${dar.nazev}</span>
              </button>
            `
          ).join("")}
        </div>
      </div>
    `;

    root.querySelectorAll(".dar-tlacitko").forEach((btn) => {
      btn.addEventListener("click", function () {
        const dar = DOSTUPNE_DARY.find((d) => d.id === this.dataset.darId);
        if (!dar) return;
        polozeneDary.push({ nazev: dar.nazev, typ: dar.typ });
        vykresliPolozeneDary();
      });
    });

    document.getElementById("svatyne-polozene-dary").addEventListener("click", function (e) {
      const btn = e.target.closest(".odebrat-dar-btn");
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      if (!Number.isNaN(idx)) {
        polozeneDary.splice(idx, 1);
        vykresliPolozeneDary();
      }
    });

    document.getElementById("svatyne-odebrat-posledni").addEventListener("click", function () {
      polozeneDary.pop();
      vykresliPolozeneDary();
    });

    document.getElementById("svatyne-vycistit").addEventListener("click", function () {
      polozeneDary = [];
      vykresliPolozeneDary();
    });

    vykresliPolozeneDary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializujSvatyni);
  } else {
    inicializujSvatyni();
  }
})();
