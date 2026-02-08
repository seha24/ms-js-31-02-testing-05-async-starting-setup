import { fetchData } from './http.js';

const button = document.querySelector('button');

const loadTitle = () => {
  return fetchData().then((extractedData) => {
    const title = extractedData.title;
    const transformedTitle = title.toUpperCase();
    return transformedTitle;
  });
};

export const printTitle = () => {
  loadTitle().then((title) => {
    console.log(title);
  });
};

if (button) {
  button.addEventListener('click', printTitle);
}
