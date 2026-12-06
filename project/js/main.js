//Page Building
const page = document.body.dataset.page;

//Renders
render("#site-header", createHeader(page));
render("#site-footer", createFooter("Retro Product Micro-site"));