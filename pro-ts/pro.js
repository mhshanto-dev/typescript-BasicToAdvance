"use strict";
// generic
Object.defineProperty(exports, "__esModule", { value: true });
const addCustomerToOrder = (customerInfo) => {
    return {
        orderStatus: "pending",
        ...customerInfo,
    };
};
const result = addCustomerToOrder({
    id: 1,
    name: "Mubarak",
    hasCupon: true,
});
const result2 = addCustomerToOrder({
    id: 1,
    name: "Mubarak",
    hasCupon: true,
});
//# sourceMappingURL=pro.js.map