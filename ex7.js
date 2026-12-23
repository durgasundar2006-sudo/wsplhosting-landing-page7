function monthlyCost(price,months)
{
    return price * months;
}

function yearlyCost(price, discount = 20)
{
    const total = price*12;
    return total-(total * discount/100); 
}

function formatRupees(amount)
{
    return "₹"+ Math.round(amount).toLocaleString("en-IN");
}

const Starter = 299;
const Business = 499;
const Pro = 899;

console.log("Starter Monthly : " + formatRupees(monthlyCost(Starter,1)));
console.log("Starter Yearly : "+ formatRupees(yearlyCost(Starter)));
console.log("Business Monthly : "+ formatRupees(monthlyCost(Business,1)));
console.log("Business Yearly : "+ formatRupees(yearlyCost(Business)));
console.log("Pro montthly : "+ formatRupees(monthlyCost(Pro,1)));
console.log("Pro Yearly : "+ formatRupees(yearlyCost(Pro)));

document.querySelector("#Starter").textContent = ("Starter Monthly: "+ formatRupees(yearlyCost(Starter,1)));
document.querySelector("#Business").textContent = ("Business Monthly : "+ formatRupees(yearlyCost(Business,1)));
document.querySelector("#Pro").textContent = ("Pro Monthly : "+ formatRupees(yearlyCost(Pro,1)));
document.querySelector("#Starter").textContent = ("Starter Yearly : "+ formatRupees(yearlyCost(Starter)));
document.querySelector("#Business").textContent = ("Business Yearly : "+ formatRupees(yearlyCost(Business)));
document.querySelector("#Pro").textContent = ("Pro Yearly : "+ formatRupees(yearlyCost(Pro)));
