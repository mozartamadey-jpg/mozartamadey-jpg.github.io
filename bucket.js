
(() => {
  document.documentElement.setAttribute('data-static-store', '');
  const pages = new Set(["/","/catalog","/reviews","/contacts","/delivery","/offer","/privacy-policy","/consent","/product/hudi-beloe-kulturnyj-kod-ornament","/product/hudi-chernoe-kulturnyj-kod-kovyor","/product/hudi-chernoe-kulturnyj-kod-hohloma","/product/hudi-chernoe-kulturnyj-kod-kletchataya-sumka","/product/hudi-chernoe-s-lampasami-hohloma","/product/zip-hudi-chernoe-s-podkladom-hohloma-1","/product/zip-hudi-chernoe-s-podkladom-gzhel-1","/product/hudi-chernoe-s-lampasami-hohloma-1","/product/bryuki-chernye-s-lampasami-gzhel","/product/hudi-beloe-kulturnyj-kod-beryozy","/product/futbolka-chernaya-s-lampasami-gzhel","/product/futbolka-chernaya-s-lampasami-gzhel-1","/product/shorty-chernye-s-lampasami-gzhel","/product/hudi-beloe-kulturnyj-kod-gzhel","/product/hudi-beloe-s-lampasami-gzhel","/product/hudi-beloe-s-lampasami-gzhel-1","/product/zip-hudi-beloe-s-vyshivkoj-gzhel-2-0","/product/zip-hudi-beloe-s-podkladom-gzhel-1","/product/zip-hudi-beloe-s-podkladom-gzhel-2","/product/zip-hudi-beloe-s-podkladom-gzhel-3","/product/futbolka-belaya-s-lampasami-gzhel","/product/futbolka-belaya-s-lampasami-gzhel-1","/product/futbolka-belaya-1","/product/futbolka-belaya-2","/product/futbolka-belaya-3","/product/bryuki-belye-s-lampasami-gzhel","/product/shorty-belye-s-lampasami-gzhel","/product/hudi-chernoe-medved","/product/hudi-chernoe-georgij-pobedonosets","/product/hudi-chernoe-1","/product/hudi-chernoe-s-lampasami-gzhel","/product/hudi-chernoe-s-lampasami-gzhel-1","/product/hudi-chernoe-s-lampasami-gzhel-2","/product/hudi-chernoe-2","/product/hudi-chernoe-3","/product/zip-hudi-chernoe-s-vyshivkoj-hohloma-2-0","/product/zip-hudi-chernoe-s-balaklavoj-1","/product/zip-hudi-chernoe-s-balaklavoj-2","/product/zip-hudi-chernoe-1","/product/zip-hudi-chernoe-s-podkladom-gzhel-2","/product/zip-hudi-chernoe-s-podkladom-hohloma-2","/product/zip-hudi-chernoe-s-podkladom-hohloma-3","/product/zip-hudi-chernoe-s-podkladom-gzhel-3","/product/zip-hudi-chernoe-2","/product/zip-hudi-chernoe-s-balaklavoj-3","/product/futbolka-chernaya-s-lampasami-hohloma","/product/futbolka-chernaya-s-lampasami-hohloma-1","/product/futbolka-chernaya-1","/product/futbolka-chernaya-3","/product/futbolka-chernaya-s-lampasami-gzhel-2","/product/futbolka-chernaya-2","/product/futbolka-chernaya-4","/product/bryuki-chernye-s-lampasami-hohloma","/product/shorty-chernye-s-lampasami-hohloma"]);
  const groups = new Map([["Худи","/collection/1/index.html"],["Зип-худи","/collection/2/index.html"],["Футболки","/collection/3/index.html"],["Брюки","/collection/4/index.html"],["Шорты","/collection/5/index.html"],["Гжель","/collection/6/index.html"],["Хохлома","/collection/7/index.html"]]);
  function objectUrl(value) {
    if (value == null) return value;
    const url = new URL(value, location.href);
    if (url.origin !== location.origin || !pages.has(url.pathname)) return value;
    if (url.pathname === '/catalog' && groups.has(url.searchParams.get('group'))) {
      url.pathname = groups.get(url.searchParams.get('group'));
      url.searchParams.delete('group');
    } else {
      url.pathname = url.pathname.replace(/\/$/, '') + '/index.html';
    }
    return url.pathname + url.search + url.hash;
  }
  const replace = history.replaceState.bind(history);
  history.replaceState = (data, title, url) => replace(data, title, objectUrl(url));
  function linkIn(event) {
    return event.target instanceof Element && event.target.closest('a[href]');
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const link = linkIn(event);
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href.startsWith('/') || href.startsWith('//')) return;
    const target = objectUrl(href);
    if (href !== target) link.setAttribute('href', target);
  });
  document.addEventListener('submit', event => {
    if (event.target.closest('.checkout-request')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
})();
