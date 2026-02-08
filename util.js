import { fetchData } from './http.js';

export const loadTitle = async () => {
  const extractedData = await fetchData();
  const title = extractedData.title;
  const transformedTitle = title.toUpperCase();
  return transformedTitle;
};

export const printTitle = () => {
  loadTitle().then((title) => {
    console.log(title);
    return title;
  });
};
