const STORAGE_KEY = 'smash_notes_roy_chrom_v1';

Vue.createApp({
  data() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : window.DEFAULT_DATA;
    const firstMatchup = Object.keys(parsed.matchups)[0];
    const firstPlayer = Object.keys(parsed.matchups[firstMatchup].players)[0];
    return {
      data: parsed,
      selectedMatchup: firstMatchup,
      selectedPlayer: firstPlayer,
      editMode: false,
      modal: {
        show: false, cIdx: null, sIdx: null, oIdx: null,
        form: { move: '', strength: 'strong', tag: 'none', why: '', details: '' }
      }
    };
  },
  computed: {
    currentMatchup() {
      return this.data.matchups[this.selectedMatchup];
    },
    currentCategories() {
      return this.currentMatchup.players[this.selectedPlayer] || [];
    }
  },
  watch: {
    data: {
      deep: true,
      handler(val) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
      }
    }
  },
  methods: {
    onMatchupChange() {
      this.selectedPlayer = Object.keys(this.currentMatchup.players)[0];
    },
    addMatchup() {
      const name = prompt("Nom du Matchup (ex: vs Steve) :");
      if (!name || !name.trim()) return;
      const cleanName = name.trim();
      if (!this.data.matchups[cleanName]) {
        // Applique automatiquement le template pré-rempli
        this.data.matchups[cleanName] = {
          players: { "Général": window.MATCHUP_TEMPLATE() }
        };
      }
      this.selectedMatchup = cleanName;
      this.selectedPlayer = "Général";
    },
    addPlayer() {
      const name = prompt(`Ajouter un adversaire pour ${this.selectedMatchup} :`);
      if (!name || !name.trim()) return;
      const cleanName = name.trim();
      if (!this.currentMatchup.players[cleanName]) {
        this.currentMatchup.players[cleanName] = [
          {
            id: Date.now(),
            title: "Habitudes & Adaptations",
            open: true,
            subcategories: [
              { id: Date.now() + 1, title: "Neutral / Ledge / Tech", open: true, options: [] }
            ]
          }
        ];
      }
      this.selectedPlayer = cleanName;
    },
    addCategory() {
      const title = prompt("Nom de la catégorie (ex: B. Neutral / Approches) :");
      if (!title || !title.trim()) return;
      this.currentCategories.push({ id: Date.now(), title: title.trim(), open: true, subcategories: [] });
    },
    deleteCategory(cIdx) {
      if (confirm("Supprimer cette catégorie ?")) this.currentCategories.splice(cIdx, 1);
    },
    addSubcategory(cIdx) {
      const title = prompt("Nom de la sous-catégorie (ex: Low %, Ledgetrap) :");
      if (!title || !title.trim()) return;
      this.currentCategories[cIdx].subcategories.push({ id: Date.now(), title: title.trim(), open: true, options: [] });
    },
    deleteSub(cIdx, sIdx) {
      if (confirm("Supprimer cette sous-catégorie ?")) this.currentCategories[cIdx].subcategories.splice(sIdx, 1);
    },
    openOptModal(cIdx, sIdx, oIdx) {
      this.modal.cIdx = cIdx;
      this.modal.sIdx = sIdx;
      this.modal.oIdx = oIdx;
      if (oIdx === null) {
        this.modal.form = { move: '', strength: 'strong', tag: 'none', why: '', details: '' };
      } else {
        const opt = this.currentCategories[cIdx].subcategories[sIdx].options[oIdx];
        this.modal.form = { move: opt.move, strength: opt.strength, tag: opt.tag, why: opt.why, details: opt.details };
      }
      this.modal.show = true;
    },
    saveOption() {
      if (!this.modal.form.move.trim()) return;
      const list = this.currentCategories[this.modal.cIdx].subcategories[this.modal.sIdx].options;
      if (this.modal.oIdx === null) {
        list.push({ id: Date.now(), ...this.modal.form, open: false, techOpen: false });
      } else {
        Object.assign(list[this.modal.oIdx], this.modal.form);
      }
      this.modal.show = false;
    },
    deleteOption(cIdx, sIdx, oIdx) {
      if (confirm("Supprimer cette option ?")) {
        this.currentCategories[cIdx].subcategories[sIdx].options.splice(oIdx, 1);
      }
    },
    exportJSON() {
      const blob = new Blob([JSON.stringify(this.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'smash-notes-backup.json';
      a.click();
      URL.revokeObjectURL(url);
    },
    triggerImport() {
      this.$refs.fileInput.click();
    },
    importJSON(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed.matchups) {
            this.data = parsed;
            this.selectedMatchup = Object.keys(this.data.matchups)[0];
            this.onMatchupChange();
            alert("Import réussi !");
          }
        } catch {
          alert("Fichier JSON invalide.");
        }
      };
      reader.readAsText(file);
    }
  }
}).mount('#app');
