//Functions

//Header
function createHeader(currentPage){
    return `
        <h1>Retro Product Micro-site</h1>
        `;
}

//Footer
function createFooter(name, year = new Date().getFullYear()){
    return `
        <h6>&copy; DeadMonkey</h6>
        <h6>${name} ${year}</h6>
        `;
}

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
