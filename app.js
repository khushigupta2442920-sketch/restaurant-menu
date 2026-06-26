let totalBill = 0;

function orderMe(itemName,itemPrice,btn){
    let list = document.getElementById("order-list");
    let li = document.createElement("li");
    li.innerHTML= `<span>${itemName}</span> <span>${itemPrice}</span>`
    list.appendChild(li);

    //Bill ka total calculate karna
    totalBill = totalBill + itemPrice;

    //Naya total screen pr dikkhana
    document.getElementById("total-amount").innerText = totalBill;

    //BUTTON KA JADOO
    btn.innerText = "Added";
    btn.style.backgroundColor = "#28a745";
    btn.style.color = "white";

    //TIMER LAGANA
    setTimeout(function(){
        btn.innerText = "Add";
        btn.style.backgroundColor = "#FF6B35";
    },1000);
}
function placeOrder() {
    // Agar customer ne kuch add hi nahi kiya (Bill 0 hai)
    if (totalBill === 0) {
        alert("please place your order first 😋");
    } 
    // Agar bill mein kuch amount hai
    else {
        alert(`Order placed successfully your Bill = ${totalBill}, thank u! 🎉`);
        
        // (Optional Jadoo) Order place hone ke baad bill wapas zero karna aur list khali karna
        totalBill = 0;
        document.getElementById("total-amount").innerText = totalBill;
        document.getElementById("order-list").innerHTML = ""; 
    }
}