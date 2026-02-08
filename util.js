import { fetchData } from './http.js';

export const loadTitle = () => {
  return fetchData().then((extractedData) => {
    const title = extractedData.title;
    const transformedTitle = title.toUpperCase();
    return transformedTitle;
  });
};

export const printTitle = () => {
  loadTitle().then((title) => {
    console.log(title);
    return title;
  });
};
