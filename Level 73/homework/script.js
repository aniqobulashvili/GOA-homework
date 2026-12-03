let users = ["ანა", "გიორგი", "ნინო", "ლუკა", "მარიამი"];

for (let i = 0; i < users.length; i++) {
  if (i % 2 === 0) {
    console.log("hello user 2 " + users[i]);
  } else {
    console.log("hello user 1 " + users[i]);
  }
}