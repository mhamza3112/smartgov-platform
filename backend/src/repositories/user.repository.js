const users = [];

export function createUser(user) {
  users.push(user);
  return user;
}

export function findUserByEmail(email) {
  return users.find((user) => user.email === email);
}

export function findUserById(id) {
  return users.find((user) => user.id === id);
}
