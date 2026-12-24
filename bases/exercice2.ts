const lockedUser = {
  username: "locked_out_user",
  password: "test123",
};

console.log(lockedUser.username); // locked_out_user
console.log(lockedUser.password); // test123

const usernames: string[] = [
  "standard_user",
  "locked_out_user",
  "problem_user",
  "performance_glitch_user",
];

console.log(usernames[1]); // locked_out_user
console.log(usernames.length); // 4