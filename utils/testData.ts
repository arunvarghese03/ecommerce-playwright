export const testUsers = {
  newUser: {
    username: `user${Date.now()}`,
    email: `user${Date.now()}@test.com`,
    password: 'Test@1234'
  },
  validUser: {
    username: 'testuser', // replace with actual account created manually
    password: 'Test@1234'
  },
  invalidUser: {
    username: 'wronguser',
    password: 'wrongpass'
  }
};
