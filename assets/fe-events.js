/* Fight Evolution - events list: state + type filters. */
if (!customElements.get('fe-events-list')) {
  customElements.define(
    'fe-events-list',
    class FeEventsList extends HTMLElement {
      connectedCallback() {
        this.selects = [...this.querySelectorAll('[data-fe-filter]')];
        this.cards = [...this.querySelectorAll('[data-fe-event]')];
        this.empty = this.querySelector('[data-fe-empty]');
        this.selects.forEach((s) => s.addEventListener('change', () => this.update()));
      }

      update() {
        const f = Object.fromEntries(this.selects.map((s) => [s.dataset.feFilter, s.value]));
        let shown = 0;
        this.cards.forEach((card) => {
          const ok =
            (!f.state || card.dataset.feState === f.state) && (!f.type || card.dataset.feType === f.type);
          card.hidden = !ok;
          if (ok) shown++;
        });
        if (this.empty) this.empty.hidden = shown > 0;
      }
    }
  );
}
