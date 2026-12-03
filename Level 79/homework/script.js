// //Stack: სწრაფი მეხსიერება ფუნქციების გამოძახებისთვის, პრიმიტიული მნიშვნელობებისთვის და Heap-ის ობიექტებზე მითითებებისთვის (LIFO — ბოლოს შესული პირველი გადის).

// Heap: დიდი მეხსიერების სივრცე ობიექტებისთვის, მასივებისთვის და ფუნქციებისთვის.

// Garbage Collector: ავტომატურად ასუფთავებს Heap-ს იმ ობიექტებისგან, რომლებზეც აქტიური მითითება აღარ არსებობს.


let car = {
  brand: "Toyota",
  model: "Camry",
  year: 2020
};

console.log(`მე მყავს ${car.brand} ${car.model}`);

let movie = {
  title: "Inception",
  director: "Christopher Nolan",
  "release year": 2010
};

console.log(movie["release year"]);

let user = {
  username: "gio_99",
  status: "offline"
};

user.status = "online";
console.log(user);

let book = {
  title: "ვეფხისტყაოსანი",
  author: "შოთა რუსთაველი"
};