import { printTitle } from './app';

test('should print an uppercase text', () => {
  expect(printTitle()).toBe('DELECTUS AUT AUTEM');
});
