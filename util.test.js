//DELECTUS AUT AUTEM
import { loadTitle } from './util.js';

test('should print an uppercase text', () => {
  loadTitle().then((title) => {
    expect(title).toBe('DELECTUS AUT AUTEM');
  });
});
