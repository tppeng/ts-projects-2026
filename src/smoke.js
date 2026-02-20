import { DynamicArray } from "./dynamicArray.js";
const a = new DynamicArray(2);
a.append(10);
a.append(20);
a.append(30);
console.log({ size: a.size, cap: a.capacity, v0: a.get(0), v2: a.get(2) });
//# sourceMappingURL=smoke.js.map