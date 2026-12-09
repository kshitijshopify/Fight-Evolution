/* Fight Evolution - partner directory: type tabs + name search, no reload. */
if (!customElements.get('fe-partner-directory')) {
  customElements.define(
    'fe-partner-directory',
    class FePartnerDirectory extends HTMLElement {
      connectedCallback() {
        this.tabs = [...this.querySelectorAll('[data-fe-filter]')];
        this.items = [...this.querySelectorAll('[data-fe-item]')];
        this.search = this.querySelector('[data-fe-search]');
        this.empty = this.querySelector('[data-fe-empty]');
        this.type = 'all';

        const fromUrl = new URLSearchParams(window.location.search).get('type');
        if (fromUrl && this.tabs.some((t) => t.dataset.feFilter === fromUrl)) this.type = fromUrl;

        this.tabs.forEach((tab) =>
          tab.addEventListener('click', () => {
            this.type = tab.dataset.feFilter;
            this.update();
          })
        );
        this.search?.addEventListener('input', () => this.update());
        this.update();
      }

      update() {
        const q = (this.search?.value || '').trim().toLowerCase();
        let shown = 0;
        this.tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.feFilter === this.type)));
        this.items.forEach((item) => {
          const card = item.querySelector('.fe-partner-card');
          const typeOk = this.type === 'all' || card?.dataset.feType === this.type;
          const nameOk = !q || (card?.dataset.feName || '').includes(q);
          item.hidden = !(typeOk && nameOk);
          if (!item.hidden) shown++;
        });
        if (this.empty) this.empty.hidden = shown > 0;
      }
    }
  );
}
