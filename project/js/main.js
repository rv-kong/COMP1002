//Current Page
const page = document.body.dataset.page;

//Add Metadata
const pageMeta = {
    home: {
        title: "Home",
        description: "Insert Home Description Here"
    },
    about: {
        title: "About",
        description: "Insert About Description Here"
    },
    contact: {
        title: "Contact",
        description: "Insert Contact Description Here"
    }
};

//ctaContent
const ctaContent = {
    home: { heading: "Home Content"},
    about: {heading: "About Content"},
    contact:{ heading: "Contact Content"}
};

//Build Metadata
const meta = pageMeta[page];
renderHead(createMetadata(meta.title, meta.description, meta.robots));

//Renders
render("#site-header", createHeader(page));
render("#site-footer", createFooter("Retro Product Micro-site"));