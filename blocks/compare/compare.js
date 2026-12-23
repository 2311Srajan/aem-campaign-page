/**
 * Turns authored rows into an accessible comparison table.
 * The first row holds the column names and the first cell of each row its label.
 * @param {Element} block The compare block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const columns = Math.max(...rows.map((row) => row.children.length));

  const table = document.createElement('table');
  const thead = table.createTHead();
  const tbody = table.createTBody();

  rows.forEach((row, r) => {
    const tr = document.createElement('tr');
    for (let c = 0; c < columns; c += 1) {
      const source = row.children[c];
      const isHeader = r === 0 || c === 0;
      const cell = document.createElement(isHeader ? 'th' : 'td');
      if (isHeader) cell.scope = r === 0 ? 'col' : 'row';
      if (source) cell.append(...source.childNodes);
      if (!isHeader && !cell.textContent.trim()) cell.textContent = 'Not available';
      tr.append(cell);
    }
    (r === 0 ? thead : tbody).append(tr);
  });

  const scroller = document.createElement('div');
  scroller.className = 'compare-scroll';
  scroller.tabIndex = 0;
  scroller.setAttribute('role', 'region');
  scroller.setAttribute('aria-label', 'Comparison table');
  scroller.append(table);
  block.replaceChildren(scroller);
}
