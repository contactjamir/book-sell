/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prefer-const */
// const uu: any = 234455;

// (uu as number).toFixed(2)

type Obj<T> = {
  name: string;
  email: string;
  option: T;
};

let obj: Obj<number[]> = {
  name: "khalid",
  email: "@gmaile",
  option: [1234],
};

// let fn1 = (property: string): void => {
//   //   return 'fgh';
// };
// let fnV = fn1("fgh");

type Fn1 = (property: string) => void;
let fn1: Fn1 = (property) => {
  //   return 'fgh';
};
let fnV = fn1("fgh");
