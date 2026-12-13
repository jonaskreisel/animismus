(function () {
  const SLOVNIK_ZAKLADNI = [
    {
      nazev: "Animismus",
      popis: "Přirozený způsob vnímání světa, podle kterého má příroda, místa, organismy i věci vlastní duši nebo si zaslouží hluboký respekt a ohleduplnost. Není to jednotné náboženství s pevnými pravidly."
    },
    {
      nazev: "Duchovní animismus",
      popis: "Pohled, při kterém vnímáš, že stromy, řeky, kameny, zvířata, staré domy, památky i třeba emoce nebo myšlenky mají svou vlastní duši, dech nebo osobitou přítomnost."
    },
    {
      nazev: "Sekulární (ateistický) animismus",
      popis: "Věcný přístup bez víry v duchy nebo nadpřirozeno, který stojí na úctě k přírodě, živým tvorům i památkám, pokoře a vědomí, že jsme součástí provázaného celku."
    }
  ];

  const SLOVNIK_VYRAZY = [
    {
      nazev: "Duše věcí a míst",
      popis: "Představa či prožitek, že nejen živí tvorové, ale také kameny, vody, staré domy, památky, nástroje nebo i myšlenky a emoce mají svou osobitou přítomnost, paměť a nárok na slušné zacházení."
    },
    {
      nazev: "Genius loci (duch místa)",
      popis: "Jedinečná atmosféra a tichá přítomnost konkrétního místa – lesa, pramene, staré kapličky, náměstí nebo domu –, která vzniká souhrou přírody, času a lidských příběhů."
    },
    {
      nazev: "Sousedství se světem",
      popis: "Animistický postoj, ve kterém člověk nevystupuje jako pán a vlastník přírody, ale jako soused a host mezi stromy, zvířaty, vodami, místy i věcmi."
    },
    {
      nazev: "Animistická etika",
      popis: "Jednání postavené na úctě, přirozené míře a snaze neškodit z lehkovážnosti; ohleduplnost vůči živému světu, památkám i obyčejným věcem, které nám slouží."
    },
    {
      nazev: "Dary a obětiny (v civilním pojetí)",
      popis: "Drobné projevy vděčnosti a úcty k místu nebo přírodě (například kamínek, květ, jablko, voda nebo tichý pozdrav), bez nároku na protislužbu či magický účinek."
    },
    {
      nazev: "Animistický oltář / svatyně",
      popis: "Klidný koutek doma nebo v přírodě (případně digitální prostor na webu), který slouží k tichému zastavení, vděčnosti a připomínce vztahu k okolí."
    },
    {
      nazev: "Posvátná / ctěná místa",
      popis: "Konkrétní místa v krajině nebo ve městě (starý strom, studánka, kamenný most, tichý kout parku), ke kterým přistupujeme se zvláštním klidem a respektem."
    },
    {
      nazev: "Konverze k animismu",
      popis: "Tichý, postupný přechod k animistickému vnímání světa bez formálních slibů, obřadů nebo vstupu do organizace."
    },
    {
      nazev: "Duše živlů a přírodních jevů",
      popis: "Vnímání větru, deště, slunce, měsíce, ohně nebo tekoucí vody nikoli jen jako kulisy, ale jako živých sil a proměn, které utvářejí rytmus našeho dne i celé krajiny."
    },
    {
      nazev: "Paměť věcí a řemesla",
      popis: "Tichá hodnota předmětů vytvořených lidskou prací a časem (starý stůl, hrnek, kamenná zeď, nástroj), která nás vede k tomu, abychom věci zbytečně neničili a vážili si péče v nich uložené."
    },
    {
      nazev: "Hostitel a host v krajině",
      popis: "Vědomí, že při vstupu do lesa, na louku nebo k řece přicházíme do domova jiných bytostí a organismů, a podle toho se chováme tiše, slušně a bez zanechání nepořádku."
    },
    {
      nazev: "Tichý pozdrav a poděkování",
      popis: "Krátké, prosté oslovení místa, stromu, vody nebo domova v duchu či potichu, které přepíná pozornost od spěchu k přítomnosti a respektu."
    },
    {
      nazev: "Vzájemnost (reciprocity)",
      popis: "Přirozený rovnovážný vztah: když z přírody, místa nebo světa kolem sebe něco přijímáme (stín, vodu, klid, úrodu), vracíme zpět pozornost, péči a ohleduplnost."
    },
    {
      nazev: "Oživlý svět (more-than-human world)",
      popis: "Pohled, podle kterého lidský svět není jediný, na kterém záleží; kolem nás existuje bohaté společenství dalších bytostí, rostlin, hub, míst a jevů, s nimiž sdílíme jeden prostor."
    },
    {
      nazev: "Přirozená zbožnost / úcta bez dogmat",
      popis: "Schopnost cítit hluboký respekt, úžas a pokoru tváří v tvář životu a světu bez potřeby posvátných knih, kněžství nebo závazných příkazů."
    }
  ];

  function vykresliPolozky(polozky) {
    return polozky
      .map(
        (item) => `
          <article class="slovnik-polozka">
            <h3>${item.nazev}</h3>
            <p>${item.popis}</p>
          </article>
        `
      )
      .join("");
  }

  function inicializujSlovnik() {
    const root = document.getElementById("slovnik-root");
    if (!root) return;

    root.innerHTML = `
      <div class="slovnik-sekce">
        <h2>Základní pojmy</h2>
        <div class="slovnik-seznam">
          ${vykresliPolozky(SLOVNIK_ZAKLADNI)}
        </div>
      </div>

      <div class="slovnik-sekce">
        <h2>Animistické výrazy</h2>
        <div class="slovnik-seznam">
          ${vykresliPolozky(SLOVNIK_VYRAZY)}
        </div>
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializujSlovnik);
  } else {
    inicializujSlovnik();
  }
})();
