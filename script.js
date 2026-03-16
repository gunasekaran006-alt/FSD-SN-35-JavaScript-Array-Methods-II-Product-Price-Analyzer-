// 1. Initial Data Array
const products = [
    { id: 1, name: "Gaming Mouse", price: 1500 },
    { id: 2, name: "USB Cable", price: 200 },
    { id: 3, name: "Mechanical Keyboard", price: 4500 },
    { id: 4, name: "Screen Guard", price: 300 },
    { id: 5, name: "LED Monitor", price: 12000 }
];

// 2. FILTER: Remove products less than 1000
const premiumItems = products.filter(item => item.price >= 1000);

// 3. MAP & SPREAD: Add 18% GST to premium items
const analyzedData = premiumItems.map(item => {
    return {
        ...item, // Spread: Copy name and id
        priceWithTax: item.price * 1.18
    };
});

// 4. REDUCE: Calculate Grand Total
const grandTotal = analyzedData.reduce((acc, item) => acc + item.priceWithTax, 0);

// 5. DOM Manipulation: Showing data on the web page
const listContainer = document.getElementById('product-list');
const totalDisplay = document.getElementById('total-revenue');

// Use map to create HTML strings and join them
listContainer.innerHTML = analyzedData.map(item => `
    <li>
        <span>${item.name}</span>
        <span class="price">₹${item.priceWithTax.toFixed(2)}</span>
    </li>
`).join('');

// Update total revenue display
totalDisplay.innerText = `Total Revenue: ₹${grandTotal.toLocaleString()}`;
