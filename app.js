import { printTitle } from './util.js';

const button = document.querySelector('button');

if (button) {
  button.addEventListener('click', printTitle);
}
