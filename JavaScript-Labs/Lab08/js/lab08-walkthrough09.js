/* code goes here */
var isCanadian = true;
var tax = function () {
// remember : variables defined outside of a function have global scope
if (isCanadian) {
return 0.05;
} else {
return 0.0;
}
};

function calculateTax(amount,tax) {
return amount * tax();
function taxRate() {
if (isCanadian) {
return 0.05;
} else {
return 0.0;
}
}

}
function calculateTotal(price, quantity) {
    var amount = price * quantity;
return amount + calculateTax(amount, function () {
if (isCanadian) {
return 0.05;
} else {
return 0.0;
}
});
return (price * quantity) + calculateTax(price * quantity);
}