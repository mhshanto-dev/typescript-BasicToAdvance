// generic use in function

const AddCusTomerToOrder = <T extends { id: number; name: string }>(
  OrderInfo: T,
) => {
  return {
    orderStatus: "pending",
    ...OrderInfo,
  };
};

type CommonCustomerProperties = {
  id: number;
  name: string;
  hasCupon?: boolean;
};

const result = AddCusTomerToOrder<
  CommonCustomerProperties & { brand: string; price: number }
>({
  id: 1,
  name: "rahim",
  brand: "apple",
  price: 100,
});

const result2 = AddCusTomerToOrder<{
  id: number;
  name: string;
}>({
  id: 1,
  name: "rahim",
});

console.log(result);

// constraint

type FoodMenu = {
  burger: string;
  pizza: string;
  fuska: string;
};

const myfavouriteFood: keyof FoodMenu = "pizza";

//     ........................T.....................

type Person = {
  id: number;
  name: string;
  role: "admin";
  age: number;
};

const product: Person = {
  id: 1,
  name: "Tobarak",
  role: "admin",
  age: 20,
};

const result9 = product.name;
const result10 = product["name"];

//

type Role = {
  role: "admin" | "user";
};

type User = {
  id : number,
  name: string;
  age: number;
};

type UserWithRole = User & Role;

const getPropertyFromObj = <T> (obj: T, key: keyof T) => {
  return obj[key];
};

const res = getPropertyFromObj(product, "role");
console.log(res);
