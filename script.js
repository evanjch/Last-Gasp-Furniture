/*
STEPS

0. Page loads with inventory table and purchase button.
1. Prompt user for item.
2. Prompt for quantity.
3. Ask to continue shopping.
4. Ask for state abbreviation.
5. Perform business calculations.
6. Display invoice.
7. Shop Again resets page.
*/

// GLOBAL CONSTANT ARRAYS
const items = ["chair", "recliner", "table", "umbrella"];
const prices = [25.50, 37.75, 49.95, 24.89];

const states = [
"AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS",
"KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY",
"NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"
];

// GLOBAL VARIABLES
let cartItems = [];
let cartQuantities = [];

function makePurchase() {

    cartItems = [];
    cartQuantities = [];

    // 1-3 SHOPPING LOOP
    while (true) {

        let itemInput = prompt("What item would you like to buy today: Chair, Recliner, Table or Umbrella?");
        if (itemInput === null) return;

        itemInput = itemInput.toLowerCase().trim();

        if (!items.includes(itemInput)) {
            alert("Invalid item selection.");
            continue;
        }

        let quantityInput = prompt("How many " + itemInput + " would you like to buy?");
        if (quantityInput === null) return;

        let quantity = parseInt(quantityInput);

        if (isNaN(quantity) || quantity <= 0) {
            alert("Please enter a valid quantity.");
            continue;
        }

        cartItems.push(itemInput);
        cartQuantities.push(quantity);

        let continueShopping = prompt("Continue shopping? y/n");
        if (continueShopping === null) return;

        if (continueShopping.toLowerCase() !== "y") {
            break;
        }
    }

    // 4 STATE INPUT
    let stateInput = prompt("Enter two letter state abbreviation:");
    if (stateInput === null) return;

    stateInput = stateInput.toUpperCase().trim();

    if (!states.includes(stateInput)) {
        alert("Invalid state abbreviation.");
        return;
    }

    // 5 CALCULATIONS
    let subtotal = 0;

    for (let i = 0; i < cartItems.length; i++) {
        let index = items.indexOf(cartItems[i]);
        subtotal += prices[index] * cartQuantities[i];
    }

    let zone;
    switch (stateInput) {
        case "WA": zone = 1; break;
        case "OR": case "ID": case "CA": zone = 2; break;
        case "NV": case "UT": case "AZ": case "MT": zone = 3; break;
        case "TX": case "CO": case "NM": case "WY": zone = 4; break;
        case "IL": case "NY": case "FL": case "GA": zone = 5; break;
        default: zone = 6;
    }

    let shipping = subtotal > 100 ? 0 : calculateShipping(zone);

    let tax = subtotal * 0.15;
    let total = subtotal + tax + shipping;

    // 6 DISPLAY INVOICE
    displayInvoice(stateInput, subtotal, tax, shipping, total);
}

function calculateShipping(zone) {
    switch (zone) {
        case 1: return 0;
        case 2: return 20.00;
        case 3: return 30.00;
        case 4: return 35.00;
        case 5: return 45.00;
        case 6: return 50.00;
        default: return 50.00;
    }
}

function displayInvoice(state, subtotal, tax, shipping, total) {

    let invoiceHTML = "<h2>Invoice</h2>";

    invoiceHTML += "<p><strong>Items Purchased:</strong></p>";

    for (let i = 0; i < cartItems.length; i++) {
        let index = items.indexOf(cartItems[i]);
        invoiceHTML += "<p>" + cartQuantities[i] + " " +
            cartItems[i].charAt(0).toUpperCase() + cartItems[i].slice(1) +
            " @ $" + prices[index].toFixed(2) + "</p>";
    }

    invoiceHTML += "<hr>";

    invoiceHTML += "<p>State: " + state + "</p>";
    invoiceHTML += "<p>Subtotal: $" + subtotal.toFixed(2) + "</p>";
    invoiceHTML += "<p>Tax (15%): $" + tax.toFixed(2) + "</p>";
    invoiceHTML += "<p>Shipping: $" + shipping.toFixed(2) + "</p>";
    invoiceHTML += "<p><strong>Total: $" + total.toFixed(2) + "</strong></p>";

    invoiceHTML += "<br><button onclick='location.reload()'>Shop Again</button>";

    document.getElementById("invoice").innerHTML = invoiceHTML;
}
