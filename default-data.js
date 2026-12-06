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
          // Colle ici ton tableau "A. Combo Starters & Kill Moves (Roy)" actuel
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
