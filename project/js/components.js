//Reusable Const
const siteName = "SNES";

//NavLinks
const navLinks = [
    { label: "Home", href: "index.html", page: "home"},
    { label: "About", href: "about.html", page: "about"},
    { label: "Contact", href: "contact.html", page: "contact"}
];

//Functions
//Safety Function
function escapeAttribute(text){
    return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
// Metadata Component
function createMetadata(title, description, robots = "index, follow"){
    const fullTitle = `${title} / Retro Product Micro-site`;
    return `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <title>${escapeAttribute(fullTitle)}</title>
    `;
}
//Header
function createHeader(link){
    return `
        <div>
            <figure>
                <a href="index.html" title="Return to Home">
                    <img src="img/Logo_SNES.png" alt="SNES Logo">
                </a>
            </figure>
        </div>
        <div class="site-brand">
            <p class="logo">${siteName}</p>
            <p class="logo">Shop</p>
        </div>
        <div class="controller-box">
            <h2 class="controller-title">Navigational Remote Controller</h2>
            <nav class="controller-nav" aria-label="Controller Navigation">
                <div class="d-pad">
                    <a href="#site-header" class="d-button up" title="Top of Page">\u25B3</a>
                    <a href="${link.last}" class="d-button left" title="Last Product">\u25C1</a>
                    <div class="d-button-center"></div>
                    <a href="${link.next}" class="d-button right" title="Next Product">\u25B7</a>
                    <a href="#site-footer" class="d-button down" title="Bottom of Page">\u25BD</a>
                </div>
                <div class="center-buttons">
                    <a href="about.html" class="center-button" title="About Page">SELECT</a>
                    <a href="index.html" class="center-button" title="Home Page">START</a>
                </div>
                <div class="buttons">
                    <div class="top-buttons">
                        <a href="contact.html" class="round-button y-button" title="Contact Us">Y</a>
                        <a href="shop.html" class="round-button x-button" title="Shop">X</a>
                    </div>
                    <div class="bottom-buttons">
                        <a href="javascript: showCart(cart)" class="round-button b-button">B</a>
                        <a href="javascript: purchaseCart(cart)" class="round-button a-button">A</a>
                    </div>
                </div>
            </nav>
        </div>
        `;
}

//Footer
function createFooter(name, link, year = new Date().getFullYear()){
    return `
        <div class="controller-box">
            <h2 class="controller-title">Navigational Remote Controller</h2>
            <nav class="controller-nav" aria-label="Controller Navigation">
                <div class="d-pad">
                    <a href="#site-header" class="d-button up" title="Top of Page">\u25B3</a>
                    <a href="${link.last}" class="d-button left" title="Last Product">\u25C1</a>
                    <div class="d-button-center"></div>
                    <a href="${link.next}" class="d-button right" title="Next Product">\u25B7</a>
                    <a href="#site-footer" class="d-button down" title="Bottom of Page">\u25BD</a>
                </div>
                <div class="center-buttons">
                    <a href="about.html" class="center-button" title="About Page">SELECT</a>
                    <a href="index.html" class="center-button" title="Home Page">START</a>
                </div>
                <div class="buttons">
                    <div class="top-buttons">
                        <a href="contact.html" class="round-button y-button" title="Contact Us">Y</a>
                        <a href="shop.html" class="round-button x-button" title="Shop">X</a>
                    </div>
                    <div class="bottom-buttons">
                        <a href="javascript: showCart(cart)" class="round-button b-button">B</a>
                        <a href="javascript: purchaseCart(cart)" class="round-button a-button">A</a>
                    </div>
                </div>
            </nav>
        </div>
        <h6>&copy; DeadMonkey</h6>
        <h6>${name} ${year}</h6>
        `;
}


//Render
function render(selector, html){
    const element = document.querySelector(selector);

    if(element === null){
        console.log("Could not find " + selector);
        return;
    }
    element.innerHTML = html;
}

//Render Head
function renderHead(html){
    document.head.insertAdjacentHTML("afterbegin", html);
}
//Shop View Button

//View Product, Hold to Open mini product window
function viewProduct(url, holdDuration = 200){
    const btn = document.querySelector(`[data-url="${url}"]`);
    if(!btn) return;

    let holdTimer = null;

    btn.addEventListener("pointerdown", (event)=>{
        if(event.button !== 0 || holdTimer !== null) return;

        holdTimer = setTimeout(() => {
           holdTimer = null;
            window.open(
            btn.dataset.url, 
            "miniwindow",
            "width=768, height=870, left=200, top=100"
           )
        }, holdDuration);
    });
    function cancelHold(){
        clearTimeout(holdTimer);
        holdTimer = null;
    }

    btn.addEventListener("pointerup", cancelHold);
    btn.addEventListener("pointerleave", cancelHold);
    btn.addEventListener("pointercancel", cancelHold);
}
function setUpResetButton(resetButton, buttonsToReset, cart, holdDuration = 150){
    let holdTimer = null;

    resetButton.addEventListener("pointerdown", (event)=>{
        if(event.button !== 0 || holdTimer !== null) return;

        holdTimer = setTimeout(() => {
           holdTimer = null;
            buttonsToReset.forEach((addButton) => {
                addButton.classList.remove("toggled");
            });
            cart.length = 0;
        }, holdDuration);
    });
    function cancelHold(){
        clearTimeout(holdTimer);
        holdTimer = null;
    }

    resetButton.addEventListener("pointerup", cancelHold);
    resetButton.addEventListener("pointerleave", cancelHold);
    resetButton.addEventListener("pointercancel", cancelHold);
}
function showCart(cart){
    const message = cart.length
        ? `Cart: \n${cart.join("\n")}\n\nPress A to Confirm Purchase`
        : "Your cart is empty.";
    
    alert(message);
}
function purchaseCart(cart){
    const message = cart.length
        ? `Purchased: ${cart.join(", ")}`
        : "Cannot purchase empty cart.";
    
    alert(message);
}