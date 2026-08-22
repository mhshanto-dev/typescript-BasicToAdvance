"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user1 = {
    name: "mubarak",
    age: 20,
    email: "mubarak@pHero",
    isActive: true,
    address: "Dhaka",
    organization: "pHero",
    role: "user",
};
const isTrue = true;
const isActive = true;
const add = (num1, num2) => {
    return num1 + num2;
};
const sub = (num1, num2) => {
    return num1 - num2;
};
// type guard and type assertion
// type assertion
let anything;
anything = "hello";
anything = 1;
anything = true;
// anything.
anything.toFixed(2);
anything.toLowerCase();
//type guard
const calculateDeliveryFee = (distance) => {
    if (typeof distance === "number") {
        return distance * 100;
    }
    else if (typeof distance === "string") {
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
const friend = ["mim", "fahim", "tamim"];
const rollNUmbers = [1, 2, 3];
const isEligible = [true, false, true];
const cordinates1 = [1, 2];
const cordinates2 = ["1", "2"];
// generic + function
const addCustomerToOrder = (customerInfo) => {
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
//# sourceMappingURL=advance.js.map