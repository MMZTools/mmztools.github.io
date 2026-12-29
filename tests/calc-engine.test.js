// Run with: node tests/calc-engine.test.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const page = fs.readFileSync(path.join(__dirname, "..", "calculator.html"), "utf8");
const parser = page.slice(page.indexOf("// parser:start"), page.indexOf("// parser:end"));
const context = vm.createContext({});
vm.runInContext(parser + "\nfunction run(source, mode) { angleMode = mode || 'DEG'; return calculate(source); }", context);

let count = 0;
function is(source, expected, mode) {
  count++;
  const actual = context.run(source, mode);
  assert(Math.abs(actual - expected) <= 1e-12 * Math.max(1, Math.abs(expected)), `${source}: got ${actual}, expected ${expected}`);
}
function fails(source, message, mode) {
  count++;
  assert.throws(() => context.run(source, mode), error => message.test(error.message), source);
}

// Standard behaviour
is("2+3*4", 14); is("10-4-3", 3); is("100/5/2", 10); is("0.1+0.2", 0.3); is("200+10%", 200.1); is("50%*80", 40);
is("-5+3", -2); is("2*-3", -6); is("--5", 5); is("1E-7+1", 1.0000001); is("2.5E+3*2", 5000);
// Brackets, precedence, powers
is("(2+3)*4", 20); is("((1+2)*(3+4))", 21); is("-2^2", -4); is("(-2)^2", 4); is("2^3^2", 512); is("2^-2", 0.25);
is("2*3^2", 18); is("√(16)+1", 5); is("9^0.5", 3);
// Implicit multiplication and constants
is("2π", 2 * Math.PI); is("3(4+1)", 15); is("2e", 2 * Math.E); is("(1+1)(2+2)", 8); is("1/2π", Math.PI / 2);
// Factorial
is("0!", 1); is("5!", 120); is("-3!", -6); is("3!!", 720); is("170!", 7.257415615307999e306);
// Trigonometry in degrees and radians
is("sin(30)", 0.5); is("cos(60)", 0.5); is("tan(45)", 1); is("sin(180)", 0); is("cos(90)", 0);
is("sin(π/2)", 1, "RAD"); is("sin(π)", 0, "RAD"); is("cos(π)", -1, "RAD"); is("tan(π/4)", 1, "RAD");
is("asin(0.5)", 30); is("acos(0.5)", 60); is("atan(1)", 45); is("asin(1)", Math.PI / 2, "RAD");
// Logarithms
is("log(1000)", 3); is("ln(e)", 1); is("ln(e^(2))", 2); is("10^(log(7))", 7);
// Errors
fails("5/0", /divide by zero/); fails("0^-1", /divide by zero/); fails("tan(90)", /Undefined/);
fails("tan(π/2)", /Undefined/, "RAD"); fails("√(-4)", /real number/); fails("(-8)^(0.5)", /real number/);
fails("log(0)", /above 0/); fails("ln(-1)", /above 0/); fails("asin(2)", /−1 to 1/);
fails("171!", /170/); fails("2.5!", /Factorial/); fails("(-3)!", /Factorial/); fails("10^1000", /out of range/);
fails("(2+3", /bracket/); fails("2+3)", /Invalid/); fails("sin", /Invalid/); fails("2+", /number/);
fails("alert(1)", /Invalid expression/); fails("constructor", /Invalid expression/); fails("(".repeat(500) + "1" + ")".repeat(500), /Invalid/);

// Step-by-step follows the order of operations
context.run("2+3*4");
assert.strictEqual(vm.runInContext("steps.join('; ')", context), "3 × 4 = 12; 2 + 12 = 14"); count++;
context.run("sin(30)^2+5!");
assert.strictEqual(vm.runInContext("steps.join('; ')", context), "sin(30°) = 0.5; 0.5 ^ 2 = 0.25; 5! = 120; 0.25 + 120 = 120.25"); count++;

// Fractions
function fraction(x, expected) { count++; const f = context.toFraction(x); assert.strictEqual(`${f.exact ? "=" : "~"}${f.top}/${f.bottom}`, expected, String(x)); }
fraction(0.5, "=1/2"); fraction(0.75, "=3/4"); fraction(-0.125, "=-1/8"); fraction(1.5, "=3/2"); fraction(0.333333333333, "=1/3");
fraction(0.142857142857, "=1/7"); fraction(3, "=3/1"); fraction(0, "=0/1"); fraction(3.14159265359, "~312689/99532");

console.log(`${count} parser checks passed`);
