const menuButton = document.querySelector('[data-menu-button]');
const nav = document.querySelector('[data-nav]');

menuButton?.addEventListener('click', () => {
  const open = nav?.classList.toggle('is-open') ?? false;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '닫기' : '메뉴';
});

const backToTop = document.querySelector('[data-back-to-top]');
const updateBackToTop = () => backToTop?.classList.toggle('is-visible', window.scrollY > 700);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const searchInput = document.querySelector('[data-search]');
const cards = [...document.querySelectorAll('.topic-card')];

if (searchInput && cards.length) {
  fetch('assets/content-index.json')
    .then(response => response.json())
    .then(index => {
      const textByHref = new Map(index.map(item => [`${item.slug}.html`, item.text.toLowerCase()]));
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = '일치하는 주제가 없습니다. 다른 키워드로 검색해보세요.';
      searchInput.addEventListener('input', event => {
        const query = event.target.value.trim().toLowerCase();
        let visible = 0;
        for (const card of cards) {
          const href = card.getAttribute('href');
          const haystack = `${card.textContent} ${textByHref.get(href) || ''}`.toLowerCase();
          const matches = !query || haystack.includes(query);
          card.hidden = !matches;
          if (matches) visible += 1;
        }
        if (!visible && !empty.isConnected) document.querySelector('[data-search-list]')?.append(empty);
        if (visible && empty.isConnected) empty.remove();
      });
    })
    .catch(() => {
      searchInput.placeholder = '페이지 제목으로 검색';
    });
}

