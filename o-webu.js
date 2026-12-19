(function () {
  const obsahOWebu = {
    eyebrow: "Projekt",
    nadpis: "O webu",
    perex: "Web animismus.eu vznikl z jednoduché potřeby: aby byla větší informovanost o animismu srozumitelnou, klidnou a civilní formou.",
    uvod: "Jde o osobní projekt jednoho člověka, který má blízko k přírodním vírám, má rád louky a staví se otevřeně proti jakýmkoli dogmatům.",
    boxy: [
      {
        titulek: "Duchovní i sekulární pohled bok po boku",
        text: "Animismus tu neberu jen jako dávný pojem z učebnic. Blízký je mi pohled, ve kterém má živý svět, místa i věci svou duši nebo osobitou přítomnost, stejně jako věcný, sekulární respekt k přírodě a živým bytostem bez nadpřirozena. Oba přístupy považuji za rovnocenné. A stejně tak animismus nekončí v lese nebo na louce – vztahuje se i na města, staré domy, památky a obyčejné věci, které nás každý den obklopují."
      },
      {
        titulek: "Co tady nenajdeš",
        text: "Vyhýbám se světu New Age a ezoteriky. Web animismus.eu nebude nikdy za peníze. Nenajdeš tu žádné kurzy pro lepší duchovno, žádnou politiku ani žádnou evangelizaci."
      }
    ],
    zaverTitulek: "Klid, míra a respekt bez nátlaku",
    zaverText: "Tento web nikoho nepřesvědčuje, nevytváří žádná pravidla ani se nesnaží z nikoho udělat člena nějakého společenství. Hlavní myšlenka, kterou si z něj můžeš odnést, je prostá: respektuj přírodu – a s ní i svět kolem sebe."
  };

  function vytvorHTML() {
    const boxyHTML = obsahOWebu.boxy
      .map(function (box) {
        return (
          '<div class="info-box">' +
          "<h2>" + box.titulek + "</h2>" +
          "<p>" + box.text + "</p>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<article class="prose">' +
      '<span class="eyebrow">' + obsahOWebu.eyebrow + "</span>" +
      "<h1>" + obsahOWebu.nadpis + "</h1>" +
      '<p class="lead">' + obsahOWebu.perex + "</p>" +
      "<p>" + obsahOWebu.uvod + "</p>" +
      boxyHTML +
      "<h2>" + obsahOWebu.zaverTitulek + "</h2>" +
      "<p>" + obsahOWebu.zaverText + "</p>" +
      "</article>"
    );
  }

  function vykresliOWebu() {
    const cil = document.getElementById("o-webu-root");
    if (!cil) return;
    cil.innerHTML = vytvorHTML();
  }

  window.vykresliOWebu = vykresliOWebu;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", vykresliOWebu);
  } else {
    vykresliOWebu();
  }

  window.addEventListener("hashchange", function () {
    if (window.location.hash === "#o-webu") {
      vykresliOWebu();
    }
  });
})();
