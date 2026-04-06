// // //ობიექტები
// const student = {
//   name: "Mariam",
//   surname: "Totoghashvili",
//   age: 20,
//   greeting: function () {
//     console.log("Hello! I am " + this.name);
//   },

//   //დამატებითი ობირქტი ობიექტში და როგორ გამოგვაქვს
//   parents: { mother: "Natia", father: "Imeda" },
// };

// console.log(student.parents.father);

// // console.log(student);
// // //კონკრეტული მნიშვნლობის/ღირენულების (value) გამოტანა წერტილით dot notation
// // console.log(student.surname);
// // console.log(student.age);
// // console.log(student.name);

// // //ცვლადის მნიშვნელობის ამოღება brackets notation-ით
// // console.log(student["name"]);

// // //ობიექტში ცვლადის მნიშვნელობის შეცვლა
// // student.age = 22;
// // console.log(student.age);

// // let keyName = "surname";
// // //dynamic key access
// // console.log(student[keyName]);

// // //ახალი ცვლადის დამატება არსებულ ობიექტში
// // student.location = "Tbilisi";
// // console.log(student);

// //ცვლადის ამოშლა
// // delete student.name;
// // console.log(student);

// //ფუნქციის გამოტანა ობიექტიდან
// // student.greeting();

// //ახალი ობიექტი
// const car = {
//   name: " Audi",
//   model: "RS 6 Avant",
//   power: "621 horsepower",
//   price: "$130,700",
//   year: "2026",
//   start: function () {
//     console.log("The Car is On!");
//   },
//   stop: function () {
//     console.log("The Car is Off!");
//   },
// };

// car.stop();
// car.start();

// //ციკლით გამოტანა თითოეული ცვლადის
// for (let key in student) {
//   console.log(key, student[key]);
// }

//Tasks
//1. Create an object `student` with keys `name`, `age`, and `city`. Print it.
const student = {
  name: "Mariam",
  surname: "Totoghashvili",
  age: "20",
  city: "Tbilisi",
};
console.log(student);

//2. Print `student.name` using dot notation.
console.log(student.name);

//3. Print `student["city"]` using bracket notation.
console.log(student["city"]);

//4. Create variable `keyName = "age"` and print `student[keyName]`.
let keyName = "age";
console.log(student[keyName]);

//5. Update `student.age` to a new value and print the object.
student.age = 21;
console.log(student);
//6. Add a new property `isActive` with value `true`.
student.isActive = true;
console.log(student);

//7. Add a new property `hobby` with any string value.
student.hobby = "Writing Codes";
console.log(student);

//8. Delete the `isActive` property and print the object again.
delete student.isActive;
console.log(student);

//9. Create object `car = { brand: "Toyota", model: "Corolla", year: 2020 }` and print only the model.
const car = {
  name: "Toyota",
  model: "Corolla",
  year: "2026",
};
console.log(car["model"]);

//10. Update `car.year` to `2024`.
car.year = 2024;
console.log(car);

//11. Add property `color` to `car`.
car.color = "Black";
console.log(car);

//12. Create object `book` with `title`, `author`, and `pages`, then print all three values one by one.
const book = {
  title: "The Martini Monologue",
  author: "Mariam Totoghashvili",
  pages: 378,
};
console.log(book.title);
console.log(book.author);
console.log(book.pages);

//13. Create nested object:
//const user = {
// name: "Ana",
//address: {
//city: "Tbilisi",
//street: "Aghmashenebeli",
//},
//};

//Print `user.address.city`.

const user = {
  name: "Ana",
  address: {
    city: "Tbilisi",
    street: "Aghmashenebeli",
  },
};
console.log(user.address.city);

//14. Add `zipCode` inside `user.address`.
user.address.zipCode = "0102";
console.log(user);

//15. Create object `person` with method `greet` that prints `Hello, I am ...`.
const person = {
  name: "Mariam",
  greet: function () {
    console.log("Hello, I am " + this.name);
  },
};
person.greet();

//16. Call `person.greet()`.
person.greet();

//17. Use `for...in` to print all keys in `car`.
for (let key in car) {
  console.log(key, car[key]);
}

//18. Use `for...in` to print all keys and values in `book`.
for (let key in book) {
  console.log(key, book[key]);
}
//19. Create object `course` with keys `title`, `lessonCount`, `teacher`, and `isOnline`. Loop through it with `for...in`.
const course = {
  title: "frontEndDevelopment",
  lessonCount: "76",
  isOnline: "true",
};




//20. Build and print a summary object named `profileSummary` with:
//- fullName
//- city
//- hasHobby


