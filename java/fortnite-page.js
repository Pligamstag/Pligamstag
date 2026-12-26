document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-content');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.toggle('active', b === button));
      panels.forEach((panel) => panel.classList.toggle('active', panel.id === button.dataset.tab));
    });
  });
});
