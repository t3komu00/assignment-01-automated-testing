const divide = require("../src/calculator");

test("divides two numbers correctly", () => {
  expect(divide(10, 2)).toBe(5);
});

test("throws TypeError if first argument is not a number", () => {
  expect(() => divide("a", 2)).toThrow(TypeError);
});

test("throws TypeError if second argument is not a number", () => {
  expect(() => divide(10, "b")).toThrow(TypeError);
});

test("throws TypeError if either argument is NaN", () => {
  expect(() => divide(NaN, 2)).toThrow(TypeError);
  expect(() => divide(10, NaN)).toThrow(TypeError);
});

test("throws RangeError when dividing by zero", () => {
  expect(() => divide(10, 0)).toThrow(RangeError);
});
