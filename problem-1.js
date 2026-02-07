/*function signature/sample */
function newPrice(currentPrice, discount) {
  // You have to write your code here
  let finalPrice = currentPrice - (currentPrice * discount) / 100;
  if (
    discount > 0 &&
    discount < 100 &&
    typeof currentPrice === "number" &&
    typeof discount === "number"
  ) {
    return finalPrice.toFixed(3);
  } else {
    return "Invalid";
  }
}
let answer = newPrice(1000, 20);
console.log(answer);
