import './styles.css';

const button = document.querySelector('#check');
const result = document.querySelector('#result');

button.addEventListener('click', () => {
  result.textContent = 'JavaScript работает!';
});
