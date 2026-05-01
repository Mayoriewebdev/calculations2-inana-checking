// dropdown javascript
function toggleDropdown() {
    document.getElementById("coinDropdown").classList.toggle("active");
}

function selectCoin(name, icon) {
    document.getElementById("coinName").innerText = name;
    document.getElementById("coinIcon").src = icon;
    document.getElementById("coinDropdown").classList.remove("active");
}






// coin javascript
const pricePerCoin = 0.005;
const minAmount = 50;

// click buttons
function setAmount(amount) {
    document.getElementById("amountDisplay").value = amount;
    updateUI(amount);
}

// typing input
function updateFromInput() {
    let amount = parseFloat(document.getElementById("amountDisplay").value);

    if (isNaN(amount)) return;

    if (amount < minAmount) {
        document.getElementById("qtyDisplay").innerText = "Min $50";
        return;
    }

    updateUI(amount);
}
// calculation
function updateUI(amount) {

    // correct quantity calculation
    let qty = amount / pricePerCoin;

    // round down and format
    qty = Math.floor(qty).toLocaleString();

    document.getElementById("qtyDisplay").innerText = qty + "pcs";
}







function selectCoin(name, icon){

    // change coin icon
    document.getElementById("coinIcon").src = icon;

    // change coin name
    document.getElementById("coinName").innerText = name;

    // hide dropdown properly
    document.getElementById("coinDropdown").classList.remove("active");

    // change title image depending on coin
    let titleImage = document.getElementById("buyTitleImage");

    if(name === "USDT"){
        titleImage.src = "images/buy usdt.png";
    }

    else if(name === "BTC"){
        titleImage.src = "images/buy btc.png";
    }

    else if(name === "BNB"){
        titleImage.src = "images/buy bnb.png";
    }

    else if(name === "NGN"){
        titleImage.src = "images/buy ngn.png";
    }

    else if(name === "DOGE"){
        titleImage.src = "images/buy doge.png";
    }

}


// crypto images chnages with dropdown









function selectCoin(name, icon){

    // change coin icon
    document.getElementById("coinIcon").src = icon;

    // change coin name
    document.getElementById("coinName").innerText = name;

    // hide dropdown properly
    document.getElementById("coinDropdown").classList.remove("active");

    // title image logic
    let titleImage = document.getElementById("buyTitleImage");

    if(name === "USDT"){
        titleImage.src = "images/buy usdt.png";
    }
    else if(name === "BTC"){
        titleImage.src = "images/buy btc.png";
    }
    else if(name === "BNB"){
        titleImage.src = "images/buy bnb.png";
    }
    else if(name === "NGN"){
        titleImage.src = "images/buy ngn.png";
    }
    else if(name === "DOGE"){
        titleImage.src = "images/buy doge.png";
    }

    // exchange rate logic (KEEP THIS)
    const symbol = document.querySelector(".dollar");
    const amountInput = document.getElementById("amountDisplay");
    const buttons = document.querySelectorAll(".amount-buttons button");

    if(name === "NGN"){

        symbol.innerText = "₦";

        let nairaValue = Math.round(50 * usdToNgn);

        amountInput.value = nairaValue;
        amountInput.min = nairaValue;

        buttons[0].innerText = "₦" + Math.round(50 * usdToNgn).toLocaleString();
        buttons[1].innerText = "₦" + Math.round(150 * usdToNgn).toLocaleString();
        buttons[2].innerText = "₦" + Math.round(500 * usdToNgn).toLocaleString();
        buttons[3].innerText = "₦" + Math.round(2000 * usdToNgn).toLocaleString();

    } else {

        symbol.innerText = "$";

        amountInput.value = 50;
        amountInput.min = 50;

        buttons[0].innerText = "$50";
        buttons[1].innerText = "$150";
        buttons[2].innerText = "$500";
        buttons[3].innerText = "$2,000";
    }
}





