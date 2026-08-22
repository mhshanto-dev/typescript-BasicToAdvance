"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const add = (num1, num2) => {
    return num1 + num2;
};
add(2, 5);
// primitive type
const studentName = "Mubarak Hossain";
const age = 27;
const isActive = true;
const cupon = null;
const delivery = undefined;
// console.log(studentName);
// array
const foodName = ["mutton", "chicken", "fish"];
foodName.push("salmon");
const result = foodName.map((food) => {
    return food.replace("fish", "shrimp");
});
// console.log(result);
const studentID = [1, 2, 3, 4, 5];
studentID.push(6);
const studentId2 = ["1", "2", "3", "4", "5"];
const studnetID3 = [1, 2, 3, 4, 5];
const studentID4 = [true, false];
const stuent5 = ["jolil", "kholi", "molil"];
const newStudnet5 = stuent5.map((stuent) => stuent.replace("jolil", "Holil"));
console.log(`student5 is replace to  ${newStudnet5}`);
// tuple length fixed value fiexed
const studentLocation = [1, 5]; // tuple fixed length , fixed value
const childrenWithCourse = ["jolil", "phitron", 70];
// object data types collection of data
const student = {
    id: 1,
    name: "Mubarak",
    age: 20,
    isActive: true,
};
const Nayok = {
    name: "josim uddin",
    age: 99,
    isActor: true,
    movieName: "doraemon",
    howmuchMovie: 100,
};
const product3 = {
    id: 3,
    name: "mobile",
    age: 1,
    isActive: true,
    address: "Dhaka",
    organization: "Phero",
};
const product2 = {
    id: 1,
    name: "Laptop",
    age: 20,
    isActive: true,
    address: "Dhaka",
    organization: "pHero",
};
const product = {
    id: 1,
    name: "Laptop",
    price: 25000,
    isAvailble: true,
    organization: "pHero",
};
console.log(`product organitazion name is ${product}`);
const fruit = {
    name: "apple",
    color: "red",
    price: 100,
    isAvailble: true,
};
const getFoodPrice = (symbolFood) => {
    return symbolFood.price;
};
// rest operator, spread operator
// spread operator
const StudentUser = {
    name: "jolil",
    profession: "developer",
    age: 20,
};
const updateStudentUser = {
    ...StudentUser,
    age: 30,
};
console.log(updateStudentUser);
// rest operator
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const sum = (...numbers) => {
    const result = numbers.reduce((total, number) => total + number, 0);
    console.log(result);
};
sum(10, 30, 40, 50);
const user = {
    name: "Mubarak",
    pofession: "developer",
    age: 20,
    address: {
        city: "Dhaka",
        country: "Bangladesh",
    },
};
const { name } = user;
console.log(user?.address?.postalCode);
// union type
let userID; // union type
userID = "1";
const payment = (method) => {
    console.log(`paying using ${method}`);
};
console.log("bkash");
const commonUser = {
    name: "Mubarak",
    age: 20,
    id: 1,
    email: "mubarak@pHero",
    role: "admin",
};
const uniqueUser = {
    name: "Mubarak",
    age: 20,
};
// same same but different ?-> ternary ??-> nullish coalescing  ?-> optional chaining
// ternary operator
const asikhAge = 20;
const msg = asikhAge >= 21 ? "He can marry" : "he can't marry now";
console.log(`Yeah his age is ${asikhAge},So ${msg}`);
// nullish coalescing operator
const user2Age = null;
const age2 = user2Age ?? 20;
console.log(age2);
const user2Name = null;
const displayName = user2Name ?? "Guest";
console.log(displayName);
// Property
// object?.property
// Method
// object.method?.()
// Array
// array?.[index]
const user9 = {
    name: "Mubarak",
    sayHello() {
        return "Hello!";
    },
    hobbies: ["Coding", "Gaming"],
};
console.log(user9?.name);
console.log(user9.sayHello?.());
console.log(user9.hobbies?.[0]);
//# sourceMappingURL=simple.js.map