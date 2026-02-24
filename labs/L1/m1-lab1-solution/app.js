import { users } from "./data.js";

const findUserById = (id) => {
  const user = users.find((user) => user.id === id);

  if (!user) {
    return "Error: User not found";
  }

  const { name, email } = user;
  return `User Found: ${name} (${email})`;
};

console.log(findUserById(1));
console.log(findUserById(10));