document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Local Storage se 'cart' key ka data uthaya
    let rawData = localStorage.getItem('cart'); 

    // Agar cart khali hai to message dikhao
    if (!rawData) {
        console.log("Cart is empty");
        document.getElementById('orderSummaryList').innerHTML = "<li class='list-group-item text-center'>Your cart is empty</li>";
        document.getElementById('finalTotal').innerText = "Rs. 0";
        document.getElementById('totalItemsBadge').innerText = "0";
        return;
    }

    // 2. Data ko JSON se wapis Object banaya
    let cartItems = JSON.parse(rawData);
    
    let listContainer = document.getElementById('orderSummaryList');
    let totalElement = document.getElementById('finalTotal');
    let badgeCount = document.getElementById('totalItemsBadge');

    let grandTotal = 0;
    let totalQty = 0;

    // Purana data saaf kiya
    listContainer.innerHTML = ""; 

    // 3. Loop chala kar har item ko list mein add kiya
    cartItems.forEach(item => {
        
        // Agar quantity undefined ho to 1 maan lo, warna jo hai wo use karo
        let qty = item.quantity || 1; 
        let price = parseFloat(item.price);
        
        let lineTotal = price * qty;
        grandTotal += lineTotal;
        totalQty += qty;

        // HTML Item Design
        let html = `
            <li class="list-group-item d-flex justify-content-between lh-sm align-items-center">
                <div class="d-flex align-items-center">
                    <div>
                        <h6 class="my-0">${item.name}</h6>
                        <small class="text-muted">Price: Rs. ${price} x ${qty}</small>
                    </div>
                </div>
                <span class="text-muted fw-bold">Rs. ${lineTotal}</span>
            </li>
        `;
        
        listContainer.innerHTML += html;
    });

    // 4. Totals Update kiye
    totalElement.innerText = "Rs. " + grandTotal;
    badgeCount.innerText = totalQty;
});