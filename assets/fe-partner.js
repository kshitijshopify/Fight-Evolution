/* Fight Evolution - share button on partner profiles. */
if (!customElements.get('fe-share-button')) {
  customElements.define(
    'fe-share-button',
    class FeShareButton extends HTMLElement {
      connectedCallback() {
        const button = this.querySelector('button');
        const label = this.querySelector('[data-fe-share-label]');
        if (!button) return;
        button.addEventListener('click', async () => {
          const { url, title } = button.dataset;
          if (navigator.share) {
            try {
              await navigator.share({ title, url });
            } catch (e) {
              /* user cancelled */
            }
            return;
          }
          try {
            await navigator.clipboard.writeText(url);
            if (label) {
              const original = label.textContent;
              label.textContent = 'Link copied';
              setTimeout(() => (label.textContent = original), 2000);
            }
          } catch (e) {
            window.prompt('Copy this link', url);
          }
        });
      }
    }
  );
}
