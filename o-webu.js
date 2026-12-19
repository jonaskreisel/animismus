(function () {
  const O_WEBU_DATA = {
    eyebrow: "Projekt",
    title: "O webu",
    lead: "Web animismus.eu vznikl z jednoduché potřeby: aby byla větší informovanost o animismu srozumitelnou, klidnou a civilní formou.",
    intro: "Jde o osobní projekt jednoho člověka, který má blízko k přírodním vírám, má rád louky a staví se otevřeně proti jakýmkoli dogmatům.",
    boxes: [
      {
        heading: "Duchovní i sekulární pohled bok po boku",
        text: "Animismus tu neberu jen jako dávný pojem z učebnic. Blízký je mi pohled, ve kterém má živý svět, místa i věci svou duši nebo osobitou přítomnost, stejně jako věcný, sekulární respekt k přírodě a živým bytostem bez nadpřirozena. Oba přístupy považuji za rovnocenné. A stejně tak animismus nekončí v lese nebo na louce – vztahuje se i na města, staré domy, památky a obyčejné věci, které nás každý den obklopují."
      },
      {
        heading: "Co tady nenajdeš",
        text: "Vyhýbám se světu New Age a ezoteriky. Web animismus.eu nebude nikdy za peníze. Nenajdeš tu žádné kurzy pro lepší duchovno, žádnou politiku ani žádnou evangelizaci."
      }
    ],
    closingHeading: "Klid, míra a respekt bez nátlaku",
    closingText: "Tento web nikoho nepřesvědčuje, nevytváří žádná pravidla ani se nesnaží z nikoho udělat člena nějakého společenství. Hlavní myšlenka, kterou si z něj můžeš odnést, je prostá: respektuj přírodu – a s ní i svět kolem sebe."
  };

  function inicializujOWebu() {
    const root = document.getElementById("o-webu-root");
    if (!root) return;

    const boxesHtml = O_WEBU_DATA.boxes
      .map(
        (box) => `
          <div class="info-box">
            <h2>${box.heading}</h2>
            <p>${box.text}</p>
          </div>
        `
      )
      .join("");

    root.innerHTML = `
      <article class="prose">
        <span class="eyebrow">${O_WEBU_DATA.eyebrow}</span>
        <h1>${O_WEBU_DATA.title}</h1>
        <p class="lead">${O_WEBU_DATA.lead}</p>
        <p>${O_WEBU_DATA.intro}</p>
        ${boxesHtml}
        <h2>${O_WEBU_DATA.closingHeading}</h2>
        <p>${O_WEBU_DATA.closingText}</p>
      </article>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializujOWebu);
  } else {
    inicializujOWebu();
  }
})();
