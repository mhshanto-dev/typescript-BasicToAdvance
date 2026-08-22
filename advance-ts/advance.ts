type User = {
  name: string;
  age: number;
  email: string;
  isActive: boolean;
  address: string;
  organization: string;
};

type Role = {
  role: "user" | "admin";
};

type UserWithRole = User & Role;

const user1: UserWithRole = {
  name: "mubarak",
  age: 20,
  email: "mubarak@pHero",
  isActive: true,
  address: "Dhaka",
  organization: "pHero",
  role: "user",
};

interface IUser {
  name: string;
  age: number;
  email: string;
  isActive: boolean;
  address: string;
  organization: string;
  role: "user" | "admin";
}

interface IUserWithRole extends IUser {
  age: 30;
}

type IsBoolean = boolean;

const isTrue: IsBoolean = true;

const isActive: boolean = true;

// type Friends = string[];

// const friends: Friends = ["mim", "fahim", "tamim"];

interface IFriends {
  [index: number]: string;
}

// const friend: IFriends = ["mim", "fahim", "tamim"];

// declare types as type
type Add = (num1: number, num2: number) => number;

const add: Add = (num1, num2) => {
  return num1 + num2;
};

// declare types as interface
interface ISub {
  (num1: number, num2: number): number;
}

const sub: ISub = (num1, num2) => {
  return num1 - num2;
};

// type guard and type assertion

// type assertion
let anything: any;
anything = "hello";
anything = 1;
anything = true;

// anything.
(anything as number).toFixed(2);
(anything as string).toLowerCase();

//type guard

const calculateDeliveryFee = (distance: string | number | null) => {
  if (typeof distance === "number") {
    return distance * 100;
  } else if (typeof distance === "string") {
    const [value] = distance.split(" ");
    return Number(value) * 100;
  }
};

const result = calculateDeliveryFee("5 km");
const result2 = calculateDeliveryFee(5);
const result3 = calculateDeliveryFee(null);

console.log(result);
console.log(result2);
console.log(result3);

// Generics in typescript

// const friend: string[] = ["mim", "fahim", "tamim"];
// const rollNUmbers: number[] = [1, 2, 3];
// const isEligible: boolean[] = [true, false, true];

// const friend: Array<string> = ["mim", "fahim", "tamim"];
// const rollNUmbers: Array<number> = [1, 2, 3];
// const isEligible: Array<boolean> = [true, false, true];

type GenArray<T> = Array<T>;

const friend: GenArray<string> = ["mim", "fahim", "tamim"];
const rollNUmbers: GenArray<number> = [1, 2, 3];
const isEligible: GenArray<boolean> = [true, false, true];


type Cordinates <x , y> = [x, y];

const cordinates1: Cordinates<number, number> = [1, 2];
const cordinates2: Cordinates<string, string> = ["1", "2"];


// generic + function


const addCustomerToOrder = (
  customerInfo: {
    id: number;
    name: string;
    hasCupon: boolean;
  }
) => {
  return {
    orderStatus: "pending",
    ...customerInfo,
  };
};

const result1 = addCustomerToOrder({
  id: 22,
  name: "asraf",
  hasCupon: true,
});
