window.MATCHUP_TEMPLATE = () => ([
  {
    id: Date.now() + 1,
    title: "A. Neutral & Approches",
    open: true,
    subcategories: [
      { id: Date.now() + 11, title: "Options clés", open: false, options: [] }
    ]
  },
  {
    id: Date.now() + 2,
    title: "B. Avantage (Ledgetrap / Edgeguard / Tech Chase)",
    open: false,
    subcategories: [
      { id: Date.now() + 21, title: "Ledgetrap", open: false, options: [] },
      { id: Date.now() + 22, title: "Edgeguard", open: false, options: [] }
    ]
  },
  {
    id: Date.now() + 3,
    title: "C. Désavantage & Défense (Out of Shield / DI)",
    open: false,
    subcategories: [
      { id: Date.now() + 31, title: "Punitions OOS", open: false, options: [] },
      { id: Date.now() + 32, title: "Survie & DI", open: false, options: [] }
    ]
  }
]);

window.DEFAULT_DATA = {
  matchups: {
    "Gameplan Général (Roy)": {
      players: {
        "Général": [
          {
            id: 1,
            title: "A. Combo Starters & Kill Moves (Roy)",
            open: true,
            subcategories: [
              {
                id: 11,
                title: "1. Low % (0 - 30%)",
                open: true,
                options: [
                  { id: 101, move: "Landing Fair", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Très safe sur shield, facile à spacer, ouvre de très bonnes conversions.",
                    details: "Follow-up principal : Nair." },
                  { id: 102, move: "Rising Nair", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Ex-aequo #2. Moins safe sur shield, mais gros reward en combo et très facile à mettre en place.",
                    details: "" },
                  { id: 103, move: "Landing Up air", strength: "strong", tag: "opti", open: false, techOpen: false,
                    why: "Ex-aequo #2. Gros reward et très safe sur shield (surtout de dos), mais demande plus de setup.",
                    details: "Setup : retournement + saut." },
                  { id: 104, move: "Grab (Classique / Dash / Pivot)", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Gros reward, indispensable pour punir les shields.",
                    details: "Conversion principale : Down throw." },
                  { id: 105, move: "Jab (Sweetspot)", strength: "strong", tag: "none", open: false, techOpen: false,
                    why: "Frame 5, reward globalement similaire au Landing Fair, mais un peu plus difficile à confirmer.",
                    details: "Follow-up : Nair.\nAttention : pas toujours true à 0% / très bas %." },
                  { id: 106, move: "Full hop Fair", strength: "strong", tag: "none", open: false, techOpen: false,
                    why: "Permet de gagner le neutral dans les airs (catch un saut ou un positionnement sur plateforme).",
                    details: "Exemple de combo : Fair -> Fair -> Up air." },
                  { id: 107, move: "Side B (anglé vers le haut)", strength: "weak", tag: "none", open: false, techOpen: false,
                    why: "Pas un true combo starter, mais place l'adversaire dans un désavantage immédiat et facile à exploiter.",
                    details: "Point clé : Flick un shield directement après, car la plupart des joueurs spamment un aerial en désavantage pour essayer de reverse." },
                  { id: 108, move: "Rising Up air", strength: "neutral", tag: "none", open: false, techOpen: false,
                    why: "Plus situationnel à ces %, mais utile pour intercepter dans les airs.",
                    details: "" }
                ]
              },
              {
                id: 12,
                title: "2. Mid % (30 - 70%)",
                open: false,
                options: [
                  { id: 201, move: "Jab", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Outil roi à ces %. Rapide, facile à placer.",
                    details: "Conversions : Nair, Side B, F-smash (selon %) ou Jab -> Back air (Jair)." },
                  { id: 202, move: "Landing Up air", strength: "strong", tag: "opti", open: false, techOpen: false,
                    why: "Ex-aequo #2. Très safe sur shield et gros reward selon l'orientation.",
                    details: "• De dos (Sweetspot) : autres Up airs ou Back air.\n• De dos (Sourspot) : F-smash, Back air ou Side B.\n• De face : touche surtout en sourspot (sweetspot de face ≈ mêmes combos que de dos)." },
                  { id: 203, move: "Down tilt", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Ex-aequo #2 (surtout dès 50-60%). Très safe, force des tech chases, conditionne et donne des infos sur les habitudes de Tech.",
                    details: "Observer la Tech adverse (in / out / neutral / miss) pour punir." },
                  { id: 204, move: "Fair (Sweetspot)", strength: "strong", tag: "none", open: false, techOpen: false,
                    why: "Moins de reward brut que le Nair, mais beaucoup plus safe et meilleur en anti-approche qu'un Nair full in.",
                    details: "Perd son intérêt de combo starter autour de 60-70%." },
                  { id: 205, move: "Rising Nair", strength: "neutral", tag: "none", open: false, techOpen: false,
                    why: "Toujours facile à placer avec de bonnes conversions, mais plus risqué en approche directe sur shield.",
                    details: "" },
                  { id: 206, move: "Rising Up air", strength: "strong", tag: "none", open: false, techOpen: false,
                    why: "Excellent outil de combo et de juggle dans les airs.",
                    details: "" },
                  { id: 207, move: "Side B", strength: "weak", tag: "none", open: false, techOpen: false,
                    why: "Met dans des situations d'avantage intéressantes, mais reste un gros commit.",
                    details: "Commence à tuer vers 70%." },
                  { id: 208, move: "Sourspot Back air", strength: "weak", tag: "opti", open: false, techOpen: false,
                    why: "Le seul coup aérien en sourspot vraiment utile pour forcer des tech chases à ces %, mais difficile à placer volontairement.",
                    details: "" }
                ]
              },
              {
                id: 13,
                title: "3. High / Kill % (70%+)",
                open: false,
                options: [
                  { id: 301, move: "Jab", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Win condition principale.",
                    details: "Confirme sur Back air (Jair) pour tuer." },
                  { id: 302, move: "Landing Up air", strength: "strong", tag: "opti", open: false, techOpen: false,
                    why: "Très safe sur shield, confirme pour tuer.",
                    details: "Confirme sur Back air." },
                  { id: 303, move: "Down tilt", strength: "strong", tag: "freq", open: false, techOpen: false,
                    why: "Fonctionne toujours parfaitement à 70%+ pour envoyer en tech chase mortel.",
                    details: "Punitions sur tech chase : F-smash / Side B." },
                  { id: 304, move: "Landing Nair 1", strength: "strong", tag: "opti", open: false, techOpen: false,
                    why: "Exécution plus exigeante mais gros kill confirm.",
                    details: "Mène à F-smash ou à Jab (qui peut ensuite mener à Back air)." },
                  { id: 305, move: "Side B", strength: "weak", tag: "none", open: false, techOpen: false,
                    why: "À utiliser en whiff punish ou sur read.",
                    details: "" }
                ]
              },
              {
                id: 14,
                title: "Bonus : Coups \"Nature\" pour tuer",
                open: false,
                options: [
                  { id: 401, move: "F-smash (Sweetspot, non chargé)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~60 - 70%", details: "Réf : Poids moyen, bord Small Battlefield, ~60% rage." },
                  { id: 402, move: "Side B (4e coup avant, Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~70 - 85%", details: "" },
                  { id: 403, move: "Back air (Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~95 - 110%", details: "" },
                  { id: 404, move: "F-tilt (Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~110 - 125%", details: "" },
                  { id: 405, move: "Nair (2e hit Sweetspot, au ledge)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~115 - 130%", details: "Idéal pour catch le jump au ledge." },
                  { id: 406, move: "Up tilt (Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~125 - 140%", details: "" },
                  { id: 407, move: "Fair (Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~145 - 160% sur le terrain", details: "Tue beaucoup plus tôt offstage." },
                  { id: 408, move: "Up air (Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~150 - 160%", details: "Très dépendant de la hauteur." },
                  { id: 409, move: "Up B (au sol, Sweetspot)", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~170% (si bonne DI)", details: "" },
                  { id: 410, move: "Up throw", strength: "neutral", tag: "none", open: false, techOpen: false, why: "~180 - 190%", details: "" }
                ]
              }
            ]
          }
        ]
      }
    },
    "vs Kazuya": {
      players: {
        "Général": window.MATCHUP_TEMPLATE()
      }
    }
  }
};
