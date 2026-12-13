//Current Page
const page = document.body.dataset.page;
const controllerLinks = {
    home: {
        next: "product_one.html",
        last: "product_thr.html"
    },
    about: {
        next: "product_one.html",
        last: "product_thr.html"
    },
    contact: {
        next: "product_one.html",
        last: "product_thr.html"
    },
    shop: {
        next: "product_one.html",
        last: "product_thr.html"
    },
    product_one: {
        next: "product_two.html",
        last: "product_thr.html"
    },
    product_two: {
        next: "product_thr.html",
        last: "product_one.html"
    },
    product_thr: {
        next: "product_one.html",
        last: "product_two.html"
    }
};
//Add Metadata
const pageMeta = {
    home: {
        title: "Home",
        description: "Home Page"
    },
    about: {
        title: "About",
        description: "About SNES"
    },
    contact: {
        title: "Contact",
        description: "Contact Us!"
    },
    shop: {
        title: "Shop",
        description: "Shop for More!"
    },
    product_one: {
        title: "SNES Console",
        description: "Console with Wired Controller"
    },
    product_two: {
        title: "Wireless Controllers",
        description: "Upgrade your Controllers"
    },
    product_thr: {
        title: "Game Pack Bundle",
        description: "Variety of SNES Games in one Bundle"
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
render("#site-header", createHeader(controllerLinks[page]));
render("#site-footer", createFooter("Retro Product Micro-site", controllerLinks[page]));

//Shop Button Constants
const cart = [];
const toggleButtons = document.querySelectorAll(".button-toggle");

//View Product
document.querySelectorAll(".shop-view-button").forEach((button) => {
    viewProduct(button.dataset.url);
});

//Add To Cart
toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isAdded = button.classList.toggle("toggled");
        const key = button.dataset.key;
        
        if(isAdded){
            cart.push(key);
        } else {
            const index = cart.indexOf(key);
            if (index !== -1) cart.splice(index, 1);
        }
    });
});

//Reset
document.querySelectorAll(".button-center").forEach((button) => {
    setUpResetButton(button, toggleButtons, cart);
});