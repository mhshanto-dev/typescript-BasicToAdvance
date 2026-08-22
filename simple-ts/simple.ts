const add = (num1: number, num2: number): number => {
  return num1 + num2;
};

add(2, 5);

// primitive type
const studentName: string = "Mubarak Hossain";
const age: number = 27;
const isActive: boolean = true;
const cupon: null = null;
const delivery: undefined = undefined;
// console.log(studentName);

// array

const foodName: string[] = ["mutton", "chicken", "fish"];
foodName.push("salmon");
const result: string[] = foodName.map((food) => {
  return food.replace("fish", "shrimp");
});
// console.log(result);

const studentID: number[] = [1, 2, 3, 4, 5];
studentID.push(6);

const studentId2: Array<string> = ["1", "2", "3", "4", "5"];
const studnetID3: Array<number> = [1, 2, 3, 4, 5];
const studentID4: Array<boolean> = [true, false];

const stuent5: string[] = ["jolil", "kholi", "molil"];
const newStudnet5: string[] = stuent5.map((stuent) =>
  stuent.replace("jolil", "Holil"),
);
console.log(`student5 is replace to  ${newStudnet5}`);

// tuple length fixed value fiexed

const studentLocation: [number, number] = [1, 5]; // tuple fixed length , fixed value

const childrenWithCourse: [string, string, number] = ["jolil", "phitron", 70];

// object data types collection of data

const student: { id: number; name: string; age: number; isActive: boolean } = {
  id: 1,
  name: "Mubarak",
  age: 20,
  isActive: true,
};

// object

// interface

interface Sylabolics {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  address: string;
  organization: string;
}

// const food : Sylabolics = {
//   id: 1,
//   name: "Mubarak",
//   age: 20,
//   isActive: true,
//   address: "Dhaka",
//   organization: "Phero",
// }

// type alias
type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  address: string;
  organization: string;
};

type Josim = {
  name: string;
  age: number;
  isActor: boolean;
  movieName: string;
  howmuchMovie: number;
};

const Nayok: Josim = {
  name: "josim uddin",
  age: 99,
  isActor: true,
  movieName: "doraemon",
  howmuchMovie: 100,
};

const product3: User = {
  id: 3,
  name: "mobile",
  age: 1,
  isActive: true,
  address: "Dhaka",
  organization: "Phero",
};

const product2: User = {
  id: 1,
  name: "Laptop",
  age: 20,
  isActive: true,
  address: "Dhaka",
  organization: "pHero",
};

const product: {
  id: number;
  name: string;
  price: number;
  isAvailble: boolean;
  organization: "pHero"; // literal type
  addrss?: string;
} = {
  id: 1,
  name: "Laptop",
  price: 25000,
  isAvailble: true,
  organization: "pHero",
};

console.log(`product organitazion name is ${product}`);

type Fruit = {
  name: string;
  color: string;
  price: number;
  isAvailble: boolean;
};

const fruit: Fruit = {
  name: "apple",
  color: "red",
  price: 100,
  isAvailble: true,
};

const getFoodPrice = (symbolFood: Fruit): number => {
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

const arr: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const sum = (...numbers: number[]) => {
  const result = numbers.reduce((total, number) => total + number, 0);
  console.log(result);
};

sum(10, 30, 40, 50);

type User2 = {
  name: string;
  pofession: string;
  age: number;
  address?: {
    city: string;
    country: string;
    postalCode?: number;
  };
};

const user: User2 = {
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

let userID: string | number; // union type
userID = "1";

type PaymentMethod = "bkash" | "nagad" | "rocket"; // union  literal type

const payment = (method: PaymentMethod) => {
  console.log(`paying using ${method}`);
};
console.log("bkash");

// intersection type

type Profile = {
  name: string;
  age: number;
};

type Employe = {
  id: number;
  email: string;
  role: "admin" | "user";
};

const commonUser: Profile & Employe = {
  name: "Mubarak",
  age: 20,
  id: 1,
  email: "mubarak@pHero",
  role: "admin",
};

const uniqueUser: Profile | Employe = {
  name: "Mubarak",
  age: 20,
};

// same same but different ?-> ternary ??-> nullish coalescing  ?-> optional chaining

// ternary operator
const asikhAge: number = 20;

const msg: string = asikhAge >= 21 ? "He can marry" : "he can't marry now";
console.log(`Yeah his age is ${asikhAge},So ${msg}`);

// nullish coalescing operator

const user2Age: number | null = null;
const age2 = user2Age ?? 20;
console.log(age2);

const user2Name: string | null = null;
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
