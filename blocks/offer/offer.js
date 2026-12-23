/**
 * Whole days from today until the end date (0 on the last day).
 * @param {string} isoDate end date as YYYY-MM-DD
 * @param {Date} now current time
 * @returns {number} days left, or NaN when the date is not valid
 */
export function daysLeft(isoDate, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return NaN;
  const [y, m, d] = isoDate.split('-').map(Number);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.UTC(y, m - 1, d) - today) / 86400000);
}

/**
 * Campaign banner. Row 1 is the content; an optional row 2 is the end date.
 * @param {Element} block The offer block element
 */
export default function decorate(block) {
  const [content, end] = block.children;
  if (!content) return;
  content.className = 'offer-content';
  if (!end) return;

  const left = daysLeft(end.textContent.trim());
  if (Number.isNaN(left)) {
    // an author typed something that is not a date: hide it, keep the banner
    end.remove();
    return;
  }
  const badge = document.createElement('p');
  badge.className = 'offer-badge';
  if (left < 0) badge.textContent = 'This offer has ended';
  else if (left === 0) badge.textContent = 'Last day';
  else badge.textContent = `${left} ${left === 1 ? 'day' : 'days'} left`;
  end.replaceWith(badge);
}
