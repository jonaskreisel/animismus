(function () {
  const FAQ_DATA = {
    eyebrow: "Časté otázky",
    title: "FAQ – animismus obecně",
    lead: "Stručné odpovědi na základní otázky o animismu, jeho hranicích, etice i vztahu k dalším směrům.",
    sections: [
      {
        heading: "Co to je",
        items: [
          {
            q: "Co je animismus v základě?",
            a: "Přirozený způsob vnímání světa, který bere okolí jako živé společenství vztahů, ne jen jako soubor věcí nebo surovin."
          },
          {
            q: "Je to náboženství, církev nebo filozofie?",
            a: "Není to ani církev, ani jednotné náboženství s posvátnou knihou. V antropologii jde o široký rámec a v každodenním životě spíš o postoj nebo životní orientaci."
          },
          {
            q: "Odkud se vzalo samotné slovo?",
            a: "Z latinského anima (duše, dech, život). Do moderní vědecké debaty ho v 19. století zavedl antropolog Edward Burnett Tylor, i když samotný způsob vnímání je mnohem starší."
          }
        ]
      },
      {
        heading: "Duše, bytosti a místa",
        items: [
          {
            q: "Kdo nebo co může mít v animismu duši či přítomnost?",
            a: "Zvířata, rostliny, houby, řeky, hory i půda – a v širším pojetí také místa, stavby nebo předměty nesoucí lidskou práci a paměť."
          },
          {
            q: "Týká se animismus jen divoké přírody, nebo i měst, staveb a věcí?",
            a: "I měst, starých domů, mostů, parků a obyčejných věcí. Vztah k okolí se nemění jen proto, že místo betonu stojí louka."
          },
          {
            q: "Znamená rovnost duší, že je všechno stejné?",
            a: "Ne. Rovnost neznamená záměnnost ani popírání rozdílů – strom není člověk a potok není hrnek, ale nikdo nemá výsadní právo povyšovat se nad ostatní."
          }
        ]
      },
      {
        heading: "Víra, nadpřirozeno a božství",
        items: [
          {
            q: "Musí animismus počítat s duchy nebo nadpřirozenem?",
            a: "Nemusí. Vedle duchovního pojetí existuje i věcný, sekulární pohled založený na etice, pokoji a ekologické provázanosti bez nadpřirozena."
          },
          {
            q: "Existuje v animismu jeden nejvyšší Bůh?",
            a: "Ne jako nutný základ. Tradiční animismus typicky nestaví na jediném nadřazeném vládci nad světem, ale na mnoha rovnocenných silách, bytostech nebo vztazích."
          },
          {
            q: "Jak se liší duchovní a sekulární animistický pohled?",
            a: "Duchovní pohled pracuje s vnímáním duše či přítomnosti v bytostech a místech; sekulární pohled drží stejnou úctu a míru čistě eticky a přírodovědně."
          }
        ]
      },
      {
        heading: "Praxe, etika a hranice",
        items: [
          {
            q: "Vyžaduje animismus rituály, obřady nebo kněze?",
            a: "Nevyžaduje. Může zůstat u tichého pozdravu, vděčnosti nebo pozornosti bez prostředníků a předepsané formy."
          },
          {
            q: "Jak vypadá animistická etika v běžném životě?",
            a: "V míře, šetrnosti a odpovědnosti: brát jen tolik, kolik dává smysl, neničit z lehkovážnosti a počítat s dopady vlastních kroků."
          },
          {
            q: "Je možné absolutní nenásilí?",
            a: "V praxi ne – každý život a pobyt v krajině zanechává nějakou stopu. Proto dává větší smysl vědomá míra a péče (včetně péče o sebe sama) než iluze úplné nedotčenosti."
          }
        ]
      },
      {
        heading: "Vztah k jiným směrům",
        items: [
          {
            q: "Je animismus totéž co šintoismus, džinismus nebo pohanství?",
            a: "Ne. Šintoismus je konkrétní japonská tradice, džinismus ucelená náboženská cesta s přísnou naukou o ahimsá a pohanství je souhrnné označení pro různé předkřesťanské či obnovené směry."
          },
          {
            q: "Jak se liší od ezoteriky a New Age?",
            a: "Animismus neslibuje tajné návody, „vysoké vibrace“ ani komerční duchovní produkty. Jde o vztah ke skutečnému okolí, nikoli o módní spotřebu."
          }
        ]
      },
      {
        heading: "Příroda, čas a proměna",
        items: [
          {
            q: "Jak se animismus dívá na zvířata a rostliny?",
            a: "Bere je jako plnohodnotnou součást živého světa, ne jako kulisu nebo pouhý materiál. V praxi to neznamená zákaz jakéhokoli využívání, ale pozornost, míru a snahu neškodit z lehkovážnosti."
          },
          {
            q: "Mají v animismu význam i roční období a počasí?",
            a: "Ano, jako přirozený rytmus, kterému se svět přizpůsobuje – střídání světla, tmy, sucha a vláhy připomíná, že nic netrvá pořád stejně a že i klid nebo útlum mají svůj smysl."
          },
          {
            q: "Je animismus spojený s nějakou konkrétní kulturou nebo etnikem?",
            a: "Ne. V historii se s ním setkáváme napříč kontinenty a dobami, ale žádné jediné etnikum ani kultura na něj nemá výhradní nárok."
          },
          {
            q: "Může se animismus proměňovat v čase, třeba jak člověk stárne?",
            a: "Ano. Způsob, jakým vnímáme krajinu, paměť míst i vlastní tělo, se přirozeně vyvíjí – někdy víc přes prožitek a symboly, jindy střízlivěji a věcněji."
          },
          {
            q: "Jak se animismus dívá na smrt a zánik?",
            a: "Bere je jako přirozenou součást koloběhu života a proměny míst, ne jako něco, co je třeba popírat nebo démonizovat. V duchovním pojetí jde o proměnu či doznívání přítomnosti a paměti, v sekulárním o biologický a časový proces, který uvolňuje prostor dalšímu životu."
          },
          {
            q: "Dá se animismus spojit s vědeckým pohledem na svět?",
            a: "Ano. Moderní biologie, ekologie i zkoumání vztahů v krajině často potvrzují to, co animismus vystihuje jiným jazykem: že žádné organismy nežijí v izolaci a že všechno kolem nás je propojené do jemných, závislých celků."
          },
          {
            q: "Není animismus jen naivní nebo „pohádkový“ pohled na svět?",
            a: "Záleží na tom, jak se k němu přistoupí. Pokud by znamenal doslovnou víru v mluvící stromy nebo magii na povel, šlo by spíš o fantazii. V civilní podobě je to ale střízlivý postoj úcty, pokory a pozornosti k tomu, co skutečně žije a stojí kolem nás."
          }
        ]
      }
    ]
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderFaq() {
    const root = document.getElementById("faq-root");
    if (!root) return;

    const sectionsHtml = FAQ_DATA.sections
      .map(function (section) {
        const itemsHtml = section.items
          .map(function (item) {
            return (
              '<div class="info-box">' +
              "<h3>" + escapeHtml(item.q) + "</h3>" +
              "<p>" + escapeHtml(item.a) + "</p>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<section class="section-block">' +
          "<h2>" + escapeHtml(section.heading) + "</h2>" +
          itemsHtml +
          "</section>"
        );
      })
      .join("");

    root.innerHTML =
      '<article class="prose">' +
      '<span class="eyebrow">' + escapeHtml(FAQ_DATA.eyebrow) + "</span>" +
      "<h1>" + escapeHtml(FAQ_DATA.title) + "</h1>" +
      '<p class="lead">' + escapeHtml(FAQ_DATA.lead) + "</p>" +
      sectionsHtml +
      "</article>";
  }

  window.renderFaq = renderFaq;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFaq);
  } else {
    renderFaq();
  }

  window.addEventListener("hashchange", function () {
    if (window.location.hash === "#faq") {
      renderFaq();
    }
  });
})();
