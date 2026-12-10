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
    const links = navLinks
    //All will be changed, just grabbing the skeleton code as the idea for implementation
        .map((link) => {
            //Create SNES Controller, Highlight Button into Colour if Hovered
            const current = link.page === currentPage ? 'aria-current="page"' : "";
            return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
        })
        .join("");
    return `
        <a class="logo" href="index.html">${siteName}</a>
        <nav>
            <menu>
                ${links}
            </menu>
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
