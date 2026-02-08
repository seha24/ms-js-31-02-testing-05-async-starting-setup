// __mocks__/axios.js

export default {
  // Wrapping it in jest.fn() allows you to track calls in your tests
  get: jest.fn(() => Promise.resolve({ data: { title: 'delectus aut autem' } })),

  // It is good practice to include these for common API calls
  post: jest.fn(() => Promise.resolve({ data: {} })),
  create: jest.fn(function () {
    return this;
  }),
};
