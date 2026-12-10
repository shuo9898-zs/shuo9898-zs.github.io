const viewer = document.querySelector('[data-scene-viewer]');
const switcher = viewer.querySelector('.view-switcher');
const viewButtons = [...switcher.querySelectorAll('[data-view]')];
const scenePanels = [...viewer.querySelectorAll('[data-panel]')];

function showView(view) {
  viewButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  });
  scenePanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== view;
  });
}

viewButtons.forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.view));
});
viewer.classList.add('is-interactive');
showView(viewButtons[0].dataset.view);
switcher.hidden = false;

const copyButton = document.querySelector('[data-copy-bibtex]');
const bibtex = document.querySelector('#bibtex');
const copyStatus = document.querySelector('.copy-status');

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bibtex.textContent.trim());
      copyStatus.textContent = 'BibTeX copied.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtex);
      selection.removeAllRanges();
      selection.addRange(range);
      bibtex.focus();
      copyStatus.textContent = 'BibTeX selected. Use your keyboard to copy it.';
    }
  });
}
