var btc = document.getElementById("bitcoin");
var eth = document.getElementById("ethereum");
var doge = document.getElementById("dogecoin");

const homeBtn = document.getElementById("homeBtn");
const aboutBtn = document.getElementById("aboutBtn");
const marketBtn = document.getElementById("marketBtn");

const hamburger = document.getElementById("hamburger");
const nav = document.querySelector("nav"); 
const closeSidebar = document.getElementById("closeSidebar");
const close = document.getElementById("closeIcon");
const overlay = document.getElementById("overlay");


async function fetchPrices() {

    const coinUrl = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";

    try {
        const res = await fetch(coinUrl);
        const data = await res.json()

        btc.innerHTML = data.bitcoin.usd;
        eth.innerHTML = data.ethereum.usd;
        doge.innerHTML = data.dogecoin.usd;
        
    } catch (error) {
        console.error("Error fetching data", error);
    }
}
fetchPrices()
setInterval(fetchPrices, 10000);    // Auto-refresh every 10 seconds


function showSection (sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.style.display ="none";
    })

    const target = document.getElementById(sectionId);
    if(target) {
        target.style.display = "block"
        nav.classList.remove("active");
        overlay.classList.remove("active");
    }
}

homeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showSection("home");
});

aboutBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showSection("about");
})
marketBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showSection("market");
});

hamburger.addEventListener("click", () => {
    nav.classList.toggle("active"); 
    overlay.classList.add("active");
    
})

if (close) {
    close.addEventListener("click", (e) => {

      e.preventDefault();
      nav.classList.remove("active"); // close sidebar
      overlay.classList.remove("active");
      
    });
}

overlay.addEventListener("click", () => {
    overlay.classList.remove("active");
    nav.classList.remove("active");
})
