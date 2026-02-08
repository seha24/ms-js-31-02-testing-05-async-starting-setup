// jest.mock('./http.js');
// jest.mock('./axios.js'); --not used

import { loadTitle } from './util.js';

test('should print an uppercase text', () => {
  loadTitle().then((title) => {
    expect(title).toBe('DELECTUS AUT AUTEM');
  });
});
