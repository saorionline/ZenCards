"use strict";
let isActive = true;
let hasLiquidity = false;
const canTrade = isActive && hasLiquidity;
const alertUser = !isActive || hasLiquidity;
// Add these so we see the output
console.log("Can Trade:", canTrade);
console.log("Alert User:", alertUser);
