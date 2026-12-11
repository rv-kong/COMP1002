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
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <title>${escapeAttribute(fullTitle)}</title>
    `;
}
//Header
function createHeader(currentPage){
    return `
        <div>
            <figure>
                <a href="index.html">
                    <img src="img/Logo_SNES.png" alt="SNES Logo">
                </a>
            </figure>
        </div>
        <div>
            <p class="logo">${siteName}</p>
            <p class="logo">Shop</p>
        </div>
        <nav class="controller-nav" aria-label="Main Navigation">
            <div class="d-pad">
                <a href="" class="d-button up" title="Top of Page">\u25B3</a>
                <a href="" class="d-button left" title="Last Product">\u25C1</a>
                <div class="d-button-center"></div>
                <a href="" class="d-button right" title="Next Product">\u25B7</a>
                <a href="" class="d-button down" title="Bottom of Page">\u25BD</a>
            </div>
            <div class="center-buttons">
                <a href="" class="center-button">SELECT</a>
                <a href="" class="center-button">START</a>
            </div>
            <div class="buttons">
                <div class="top-buttons">
                    <a href="" class="round-button y-button" data-key=">Y</a>
                    <a href="" class="round-button x-button">X</a>
                </div>
                <div class="bottom-buttons">
                    <a href="" class="round-button b-button">B</a>
                    <a href="" class="round-button a-button">A</a>
                </div>
            </div>
        </nav>
        `;
}

//Footer
function createFooter(name, year = new Date().getFullYear()){
    return `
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
