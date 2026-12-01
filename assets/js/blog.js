// joyy_dev - Blog Filtering, Search & Article Code Copy
document.addEventListener('DOMContentLoaded', () => {
  // Blog listing search & category filters
  const input = document.getElementById('blogSearch');
  const cards = [...document.querySelectorAll('[data-blog-card]')];
  const buttons = [...document.querySelectorAll('[data-blog-filter]')];
  const empty = document.getElementById('blogEmpty');

  if (cards.length) {
    let category = 'all';
    const filter = () => {
      const query = (input?.value || '').trim().toLowerCase();
      let shown = 0;

      cards.forEach((card) => {
        const categoryMatch = category === 'all' || card.dataset.category === category;
        const searchMatch = !query || (card.dataset.search || card.textContent).toLowerCase().includes(query);
        const visible = categoryMatch && searchMatch;
        card.hidden = !visible;
        if (visible) shown++;
      });

      if (empty) empty.classList.toggle('show', shown === 0);
    };

    if (input) input.addEventListener('input', filter);

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        category = button.dataset.blogFilter || 'all';
        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        filter();
      });
    });

    filter();
  }

  // Add copy button to code blocks on article pages
  const codeBlocks = document.querySelectorAll('pre');
  codeBlocks.forEach((block) => {
    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-code-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.style.cssText = `
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: rgba(168, 154, 255, 0.2);
      border: 1px solid rgba(168, 154, 255, 0.3);
      color: #F4F6FF;
      border-radius: 4px;
      padding: 0.2rem 0.5rem;
      font-size: 0.75rem;
      cursor: pointer;
    `;

    block.style.position = 'relative';
    block.appendChild(copyBtn);

    copyBtn.addEventListener('click', async () => {
      const code = block.querySelector('code')?.innerText || block.innerText;
      try {
        await navigator.clipboard.writeText(code);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch (err) {
        copyBtn.textContent = 'Error';
      }
    });
  });
});
