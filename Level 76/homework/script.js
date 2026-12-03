//ჰოისტინგი არის JavaScript-ის მექანიზმი, რომლის დროსაც ცვლადებისა და ფუნქციების დეკლარაციები კოდის შესრულებამდე (კომპილაციის/მომზადების ფაზაში) ლოგიკურად „ზევით გადაინაცვლებს“ თავისი სკოუპის (scope) დასაწყისში.

greet();

function greet() {
  console.log("გამარჯობა!");
}

console.log(x);

//Arrow Function

const square = (n) => n * n;

//Function Declaration

function add(a, b) {
  return a + b;
}