let isActive: boolean = true;
let hasLiquidity: boolean = false;

const canTrade = isActive && hasLiquidity; 
const alertUser = !isActive || hasLiquidity;

// Add these so we see the output
console.log("Can Trade:", canTrade);
console.log("Alert User:", alertUser);