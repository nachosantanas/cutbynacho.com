export function visibleProjects(projects, role, limit = Infinity) {
  return projects.filter(project => role === 'all' || project.role === role).slice(0, limit);
}

export function commercialRows(count, width, gap, columns) {
  const rows = [];
  const height = (width - gap * (columns - 1)) / columns / (16 / 9);
  for (let start = 0; start < count; start += columns) {
    rows.push({start,end:Math.min(count,start+columns),height});
  }
  return rows;
}

function initProjects() {
  const sections = ['work', 'commercial'].map(id => {
    const section = document.getElementById(id);
    return {section, id, gallery:section.querySelector(id === 'work' ? '.masonry-gallery' : '.work-grid'),
      projects:[...section.querySelectorAll('[data-project-role]')].map(card => ({card, role:card.dataset.projectRole})),
      button:section.querySelector('.show-more-btn'), expanded:false, role:'all'};
  });
  document.documentElement.classList.add('projects-ready');
  const spanish = () => document.documentElement.lang === 'es';
  function render() {
    for (const state of sections) {
      const matching = visibleProjects(state.projects, state.role);
      state.gallery.hidden = !matching.length;
      let limit;
      if (state.id === 'work') {
        const columns = Number(getComputedStyle(state.gallery).getPropertyValue('--social-columns'));
        limit = columns * 3;
      } else {
        const width = Math.max(1, state.gallery.getBoundingClientRect().width);
        const gap = innerWidth <= 600 ? 12 : 20;
        const rows = commercialRows(matching.length, width, gap, innerWidth <= 600 ? 1 : innerWidth < 768 ? 2 : 3);
        limit = rows[Math.min(2, rows.length) - 1]?.end || 0;
        let top = 0;
        for (const row of rows) {
          if (!state.expanded && row.start >= limit) break;
          const cardWidth = (16 / 9) * row.height;
          for (let i = row.start; i < row.end; i++) {
            const left = (i - row.start) * (cardWidth + gap);
            Object.assign(matching[i].card.style, {left:`${left}px`,top:`${top}px`,width:`${cardWidth}px`,height:`${row.height}px`});
          }
          top += row.height + gap;
        }
        state.gallery.style.height = `${Math.max(0, top - gap)}px`;
      }
      const visible = new Set(matching.slice(0, state.expanded ? Infinity : limit));
      for (const project of state.projects) {
        project.card.hidden = !visible.has(project);
        if (project.card.hidden) project.card.querySelectorAll('video').forEach(video => video.pause());
      }
      state.section.querySelector('[data-project-empty]').hidden = matching.length > 0;
      state.gallery.hidden = !matching.length;
      state.section.querySelector('[data-project-count]').textContent = spanish()
        ? `${visible.size} de ${matching.length} proyectos` : `${visible.size} of ${matching.length} projects`;
      state.button.closest('.show-more-wrap').hidden = matching.length <= limit;
      state.button.setAttribute('aria-expanded', String(state.expanded));
      state.button.classList.toggle('open', state.expanded);
      const label = state.button.querySelector('[data-en]');
      const remaining = matching.length - visible.size;
      label.dataset.en = state.expanded ? 'Show less' : `Show ${remaining} more projects`;
      label.dataset.es = state.expanded ? 'Ver menos' : `Ver ${remaining} proyectos más`;
      label.textContent = spanish() ? label.dataset.es : label.dataset.en;
    }
    document.dispatchEvent(new Event('projectschange'));
  }
  for (const state of sections) state.section.querySelector('[data-project-filter]').addEventListener('change', event => {
    state.role = event.target.value;
    state.expanded = false;
    render();
  });
  for (const state of sections) state.button.addEventListener('click', () => {
    state.expanded = !state.expanded;
    render();
    if (!state.expanded) state.button.closest('.show-more-wrap').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'end'});
  });

  window.addEventListener('resize', render, {passive:true});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
}
if (typeof document !== 'undefined') initProjects();
