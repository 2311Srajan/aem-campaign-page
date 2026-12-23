/**
 * Question and answer rows become native details elements,
 * so keyboard and screen-reader support comes from the browser.
 * @param {Element} block The faq block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [question, answer] = row.children;
    if (!question || !question.textContent.trim() || !answer) {
      row.remove();
      return;
    }
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.append(...question.childNodes);
    answer.className = 'faq-answer';
    details.append(summary, answer);
    row.replaceWith(details);
  });
}
