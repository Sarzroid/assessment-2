
//  INVENTORY OF 5 ITEMS IN A CLINIC KIOSK
let clinicInventory = [
    { name: "Medical Masks", quantity: 50, price: 50},
    { name: "Hand Sanitizer", quantity: 2, price: 300 }, 
    { name: "Registration Forms", quantity: 100, price: 200 },
    { name: "Patient Card", quantity: 300, price: 150},  
    { name: "Bandages", quantity: 25, price: 50}
];

 console.log("Initial Inventory:\n", clinicInventory);

//      FUNCTION: addItem 

function addItem(items, newItem) {
    items.push(newItem);
    console.log("Item Added Successfully: " + newItem.name);
}


//              FUNCTION: sellItem 
function sellItem(items, name, quantity) {
    for (let i = 0; i < items.length; i++) {
      
        if (items[i].name === name) {
            
  
            if (items[i].quantity >= quantity) {
                items[i].quantity = items[i].quantity - quantity;
                
         
                let saleTotal = quantity * items[i].price;
                console.log(" Item Sold: " + quantity + " " + name + " for N" + saleTotal.toFixed(2));
            } else {
                console.log(" FAILED: Not enough stock for " + name + ". Only " + items[i].quantity + " left.");
            }
            return; 
        }
    }
    
    console.log(" FAILED: Item '" + name + "' does not exist in inventory.");
}


//                  FUNCTION: lowStock 

function lowStock(items, limit) {
    let lowItems = []; 
    
    for (let i = 0; i < items.length; i++) {
        if (items[i].quantity < limit) {
            lowItems.push(items[i]);
        }
    }
    
    return lowItems;
}


//              FUNCTION: stockValue 

function stockValue(items) {
    let totalValue = 0;
    
    for (let i = 0; i < items.length; i++) {
        let itemValue = items[i].price * items[i].quantity;
        totalValue = totalValue + itemValue;
    }
    
    return totalValue;
}


// --- TESTING THE FUNCTIONS 


console.log("--- STARTING INVENTORY VALUE ---");

console.log("Total Value: N" + stockValue(clinicInventory).toFixed(2)); 

console.log("\n--- TESTING addItem ---");
addItem(clinicInventory, { name: "Cough Syrup", quantity: 15, price: 8.00 });

// checking if the New item is added to the ClinicInventory
console.log( "The New Item Added is:", clinicInventory[clinicInventory.length -1]);

// printing all the items in the main clinic Inventory to confirm it is being added successfully
console.log("The Updated Array Item List Are:", clinicInventory);

console.log("\n--- TESTING sellItem ---");
sellItem(clinicInventory, "Medical Masks", 10); 
sellItem(clinicInventory, "Thermometers", 5);   
sellItem(clinicInventory, "Gloves", 1);         

console.log("\n--- TESTING lowStock ---");

let itemsToReorder = lowStock(clinicInventory, 10);
console.log("Items that need reordering:", itemsToReorder);

console.log("\n--- FINAL INVENTORY VALUE ---");

console.log("Total Value: N" + stockValue(clinicInventory).toFixed(2)); 