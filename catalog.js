(() => {
  const data = window.CATALOG;
  const sectionId = document.body.dataset.section;
  const root = sectionId ? '../' : './';
  const content = document.getElementById('catalogContent');
  const search = document.getElementById('searchInput');
  const dialog = document.getElementById('productDetail');
  const ordered = list => [...list].sort((a, b) => a.order - b.order);
  const sections = ordered(data.sections.filter(s => s.visible));
  const sectionsById = new Map(data.sections.map(section => [section.id, section]));
  const current = sectionsById.get(sectionId);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const image = (src, alt) => {
    const img = el('img');
    img.src = src ? (/^(https?:|data:|\/)/.test(src) ? src : root + src) : root + 'assets/catalog-placeholder.svg';
    img.alt = alt || 'Cover coming soon';
    img.width = 800; img.height = 600;
    img.addEventListener('error', () => { img.src = root + 'assets/catalog-placeholder.svg'; }, { once: true });
    return img;
  };
  function seasonal(node, section) {
    node.classList.add('seasonal-scope');
    if (section.borderAccent) node.style.setProperty('--season-border', section.borderAccent);
  }
  function activeProducts() {
    return ordered(data.products.filter(product => {
      const section = sectionsById.get(product.sectionId);
      return product.status === 'active' && section &&
        (sectionId ? section === current : section.visible) &&
        (!product.subcategoryId || data.subcategories.some(group =>
          group.id === product.subcategoryId && group.sectionId === section.id && group.visible)) &&
        (!section.activeProductIds || section.activeProductIds.includes(product.id));
    }));
  }
  function sectionCard(section) {
    const card = el('a', 'catalog-section-card');
    card.href = root + section.slug + '/';
    const isSeason = section.type === 'seasonal';
    if (isSeason) seasonal(card, section);
    card.append(image(section.image, section.imageAlt));
    const body = el('div', 'section-card-content');
    body.append(el('span', 'catalog-eyebrow', section.seasonKey || 'Explore the collection'), el('h3', '', section.title), el('p', '', section.intro), el('span', 'section-link', 'Explore section →'));
    card.append(body); return card;
  }
  function productCard(product) {
    const card = el('button', 'catalog-product');
    card.type = 'button'; card.dataset.productId = product.id;
    const companion = product.sectionId === 'all-year-lessons';
    const isSeasonal = sectionsById.get(product.sectionId)?.type === 'seasonal';
    if (isSeasonal) card.classList.add('seasonal-product');
    if (companion) card.classList.add('course-companion');
    card.setAttribute('aria-label', 'View details: ' + product.title);
    card.setAttribute('aria-haspopup', 'dialog');
    const visual = el('span', 'catalog-product-image');
    const overlay = el('span', 'catalog-overlay', product.shortDescription);
    if (companion) overlay.append(el('span', 'overlay-action', 'View details →'));
    visual.append(image(product.image, product.imageAlt), overlay);
    const body = el('span', 'catalog-product-content');
    body.append(el('span', 'product-title', product.title));
    if (isSeasonal) body.append(el('span', 'seasonal-summary', product.shortDescription));
    const level = data.levels.find(l => l.id === product.level);
    const label = [product.edition, product.publisher, product.audience, level?.title].filter(Boolean).join(' · ');
    if (label) body.append(el('span', 'catalog-label', label));
    body.append(el('span', 'detail-link', 'View details →'));
    card.append(visual, body);
    card.addEventListener('click', () => {
      document.getElementById('detailTitle').textContent = product.title;
      document.getElementById('detailLabel').textContent = label;
      document.getElementById('detailDescription').textContent = product.fullDescription || product.shortDescription;
      const img = image(product.image, product.imageAlt); img.id = 'detailImage';
      document.getElementById('detailImage').replaceWith(img);
      dialog.classList.toggle('course-detail', companion);
      dialog.classList.toggle('seasonal-detail', isSeasonal);
      dialog.querySelector('.seasonal-details')?.remove();
      if (isSeasonal) {
        const details = el('div', 'seasonal-details');
        const features = el('ul', 'seasonal-features');
        features.setAttribute('aria-label', 'Key features');
        (product.features || []).forEach(feature => features.append(el('li', '', feature)));
        details.append(features);
        if (product.packageContents?.length) {
          details.append(el('h3', '', 'Package contents'));
          const contents = el('ul', 'seasonal-package');
          product.packageContents.forEach(item => contents.append(el('li', '', item)));
          details.append(contents);
        }
        dialog.querySelector('.modal-info').append(details);
      }
      dialog.querySelector('.course-enquiry')?.remove();
      if (companion || isSeasonal) {
        const enquiry = el('button', 'btn btn-primary course-enquiry', 'Ask Inky Paws about this resource');
        enquiry.type = 'button';
        enquiry.addEventListener('click', () => { dialog.close(); document.getElementById('assistantLauncher').click(); });
        dialog.querySelector('.modal-info').append(enquiry);
      }
      dialog.showModal(); document.body.classList.add('detail-open');
      document.getElementById('detailClose').focus();
    });
    return card;
  }
  function group(title, intro, products, emptyText) {
    const node = el('section', 'catalog-group');
    node.append(el('h3', '', title));
    if (intro) node.append(el('p', 'group-intro', intro));
    if (products.length) {
      const grid = el('div', 'catalog-product-grid'); products.forEach(p => grid.append(productCard(p))); node.append(grid);
    } else node.append(el('p', 'catalog-empty', emptyText || 'Resources will be added here.'));
    return node;
  }
  function render() {
    content.replaceChildren();
    const query = search.value.trim().toLowerCase();
    const products = activeProducts().filter(p => [p.title, p.publisher, p.audience, p.shortDescription, p.fullDescription, ...(p.tags || [])].join(' ').toLowerCase().includes(query));
    document.getElementById('searchStatus').textContent = query ? `${products.length} matching resource${products.length === 1 ? '' : 's'}.` : '';
    if (!sectionId && !query) {
      const grid = el('div', 'catalog-section-grid'); sections.forEach(s => grid.append(sectionCard(s))); content.append(grid); return;
    }
    if (sectionId && !current) { content.append(el('p', 'catalog-empty', 'This section is not available.')); return; }
    if (query) { content.append(group('Search results', '', products, 'No resources found. Try another search.')); return; }
    if (!products.length && current.emptyText) {
      content.append(el('p', 'catalog-empty', current.emptyText));
      return;
    }
    ordered(data.subcategories.filter(g => g.sectionId === sectionId && g.visible)).forEach(g => {
      const list = products.filter(p => sectionId === 'teacher-workshops' ? p.subcategoryId === g.id && !p.level : p.subcategoryId === g.id);
      content.append(group(g.title, g.intro, list, sectionId === 'special-events' ? 'New individual lessons and workshops will be added here.' : undefined));
    });
    const ungrouped = products.filter(p => !p.subcategoryId && !p.level);
    if (ungrouped.length) content.append(group('Resources', '', ungrouped));
    if (sectionId === 'teacher-workshops') {
      content.append(el('h2', 'levels-title', 'Workshop level groups'));
      ordered(data.levels.filter(l => l.visible)).forEach(l => content.append(group(l.title, l.intro, products.filter(p => p.level === l.id), 'Workshop placement to be confirmed.')));
    }
  }
  if (sectionId) {
    const intro = document.getElementById('catalogIntro');
    const back = el('a', 'catalog-back', '← Back to catalogue'); back.href = root + 'index.html#catalog'; intro.append(back);
    if (current) {
      document.title = current.title + ' · Inky Paws';
      intro.append(el('h1', '', current.title), el('p', 'group-intro', current.pageIntro || current.intro));
      if (current.resourceNote) intro.append(el('p', 'course-resource-note', current.resourceNote));
      document.getElementById('browseTitle').textContent = 'Explore resources';
      document.getElementById('browseHint').textContent = 'Select a card to view its details.';
      if (current.type === 'seasonal') {
        seasonal(document.querySelector('.section-shell'), current);
        const banner = el('div', 'season-banner');
        banner.append(image(current.image, current.imageAlt), el('div', '', ''));
        banner.lastChild.append(el('h2', '', current.displayTitle || current.title), el('p', '', current.intro)); intro.append(banner);
      }
    }
  } else {
    const promo = document.getElementById('seasonalPromo');
    const section = sections.find(section => section.type === 'seasonal');
    if (section) {
      seasonal(promo, section);
      const link = el('a', 'section-link', 'Explore seasonal lessons →');
      link.href = root + section.slug + '/';
      promo.append(el('span', 'catalog-eyebrow', section.seasonKey), el('h2', '', section.displayTitle || section.title), el('p', '', section.intro), image(section.image, section.imageAlt), link);
    } else promo.hidden = true;
  }
  document.getElementById('detailClose').addEventListener('click', () => dialog.close());
  document.addEventListener('keydown', event => {
    if (dialog.open && event.key === 'Tab') {
      const controls = [...dialog.querySelectorAll('button:not([disabled]), a[href]')];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  dialog.addEventListener('close', () => document.body.classList.remove('detail-open'));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  search.addEventListener('input', render); render();
})();
