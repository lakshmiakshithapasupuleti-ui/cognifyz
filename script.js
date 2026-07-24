console.log('script.js loaded');

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reverse-form');
  const input = document.getElementById('text-input');
  const status = document.getElementById('status');
  const result = document.getElementById('result');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('reverse submit', { value: input.value });

    if (!input.value.trim()) {
      status.textContent = 'Please enter some text to reverse.';
      status.style.color = '#c42b1c';
      result.textContent = '';
      return;
    }

    const reversed = reverseString(input.value);
    result.textContent = reversed;
    status.textContent = 'Reversed!';
    status.style.color = '#0f6cbd';
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function reverseString(s) {
  return String(s).split('').reverse().join('');
}
