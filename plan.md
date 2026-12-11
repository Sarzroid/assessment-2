The Plan
Create the List: 
Start with an array of 5 clinic items. Each item will have a name, quantity, and price.

addItem(items, item): 
A function to add a new object to the list.

sellItem(items, name, quantity): 
A function to find an item by name, check if there is enough stock, and subtract the quantity.

lowStock(items, limit): 
A function to return a new list of only the items that are running low.

stockValue(items): 
A function that loops through everything and calculates the total money value of the whole inventory.

# Assessment 2 Plan - Kiosk Inventory

## 1. Example Item
Here is one example item that will be in the inventory list:

{ name: "Medical Masks", quantity: 50, price: 50},

## 2. The Four Functions (Part B)

Here is what goes in (parameters) and what comes back (return value) for each function:

### 1. addItem(items, item)
- **What goes in:** The current array of items (`items`) and the new item object to add (`item`).
- **What comes back:** Nothing is returned. The function just changes the original array by pushing the new item into it. (It will print a success message to the console).

### 2. sellItem(items, name, quantity)
- **What goes in:** The array of items (`items`), the name of the item to buy (`name`), and how many they want to buy (`quantity`).
- **What comes back:** Nothing is returned. It updates the quantity in the array if there is enough stock. If not, it prints a refusal message to the console.

### 3. lowStock(items, limit)
- **What goes in:** The array of items (`items`) and a number (`limit`) representing the minimum stock level.
- **What comes back:** Returns a **new array** containing only the item objects that have a quantity lower than the limit.

### 4. stockValue(items)
- **What goes in:** The array of items (`items`).
- **What comes back:** Returns a **single number** (the total value of all stock, calculated by multiplying price x quantity for every item and adding them together).

## 3. Tests and Expected Answers

Here is one test for each function and what I expect the answer to be:

### Test 1: addItem
- **Test:** `addItem(clinicInventory, { name: "Bandages", price: 1.50, quantity: 20 })`
- **Expected Answer:** The `clinicInventory` array will now have a length that is 1 item longer, and the console will print: "Added: Bandages".

### Test 2: sellItem
- **Test:** `sellItem(clinicInventory, "Medical Masks", 2)`
- **Expected Answer:** The quantity of "Medical Masks" in the array will decrease by 2. The console will print: "Sold 2 Medical Masks for 50".

### Test 3: lowStock
- **Test:** `lowStock(clinicInventory, 10)`
- **Expected Answer:** If "Thermometers" have a quantity of 3, the function will return an array containing the Thermometers object: `[{ name: "Thermometers", price: 15.00, quantity: 3 }]`.

### Test 4: stockValue
- **Test:** `stockValue(clinicInventory)`
- **Expected Answer:** Returns a total number. For example, if there are 50 Masks at 50 (50) and 10 Sanitizers at 300 (300), it will return `55` (or whatever the total is based on the starting array).