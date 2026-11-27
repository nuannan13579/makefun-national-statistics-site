// Sortable, searchable tables. A table is built once from rows and column
// definitions; clicking a header sorts by that column (numbers sort as
// numbers, text as text), and an optional search box filters rows live.
// The state lives on the table element itself, so every table on the site
// works the same way.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function formatNumber(v) {
  if (typeof v !== 'number') return escape(v);
  return v.toLocaleString('en-US');
}

// columns: [{ key, label, numeric, format }]
// rows: array of objects with those keys.
export function sortableTable({ id, columns, rows, searchLabel = 'Search this table' }) {
  const head = columns
    .map(
      (c, i) =>
        `<th scope="col"><button type="button" class="sort-btn${c.numeric ? ' numeric' : ''}" data-col="${i}" data-key="${c.key}" aria-sort="none">${escape(c.label)} <span class="sort-arrow" aria-hidden="true"></span></button></th>`,
    )
    .join('');
  const body = rows
    .map(
      (r) =>
        `<tr>${columns
          .map((c) => `<td class="${c.numeric ? 'numeric' : ''}">${c.format ? c.format(r[c.key]) : formatNumber(r[c.key])}</td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-tools">
    <label class="search-box"><span class="visually-hidden">${escape(searchLabel)}</span>
    <input type="search" data-search-for="${id}" placeholder="${escape(searchLabel)}…" autocomplete="off"></label>
  </div>
  <div class="table-scroll"><table id="${id}" class="data-table">
    <thead><tr>${head}</tr></thead>
    <tbody>${body}</tbody>
  </table></div>
  <p class="table-count" id="${id}-count">${rows.length} rows</p>`;
}

// Wire up every sortable table and search box inside a container element.
export function wireTables(container) {
  container.querySelectorAll('table.data-table').forEach((table) => {
    const tbody = table.querySelector('tbody');
    const original = Array.from(tbody.rows);
    let sortKey = null;
    let sortDir = 1;
    table.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const col = Number(btn.dataset.col);
        const numeric = btn.classList.contains('numeric');
        if (sortKey === col) sortDir = -sortDir;
        else {
          sortKey = col;
          sortDir = 1;
        }
        table.querySelectorAll('.sort-btn').forEach((b) => b.setAttribute('aria-sort', 'none'));
        btn.setAttribute('aria-sort', sortDir === 1 ? 'ascending' : 'descending');
        btn.querySelector('.sort-arrow').textContent = sortDir === 1 ? '▲' : '▼';
        const sorted = [...original].sort((a, b) => {
          const av = a.cells[col].textContent.trim().replace(/,/g, '');
          const bv = b.cells[col].textContent.trim().replace(/,/g, '');
          if (numeric) return (parseFloat(av) - parseFloat(bv)) * sortDir;
          return av.localeCompare(bv) * sortDir;
        });
        tbody.replaceChildren(...sorted);
        applySearch();
      });
    });
    const countEl = document.getElementById(`${table.id}-count`);
    function applySearch() {
      const input = container.querySelector(`[data-search-for="${table.id}"]`);
      const q = input ? input.value.trim().toLowerCase() : '';
      let shown = 0;
      for (const row of tbody.rows) {
        const hit = !q || row.textContent.toLowerCase().includes(q);
        row.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      }
      if (countEl) countEl.textContent = `${shown} of ${original.length} rows`;
    }
    const input = container.querySelector(`[data-search-for="${table.id}"]`);
    if (input) input.addEventListener('input', applySearch);
    // Keep a reference so a later re-sort still filters correctly.
    table._applySearch = applySearch;
  });
}
