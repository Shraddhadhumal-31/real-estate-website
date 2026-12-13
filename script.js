// Shared navigation and footer
const header = document.querySelector('#siteHeader');
header.innerHTML = `<header class="header"><nav class="navbar container">
    <a href="index.html" class="logo"><img src="assets/logo.png" alt="Logo"></a>
    <ul class="navLinks">
        <li><a href="index.html#home">Home</a></li>
        <li><a href="index.html#explore"><i class="fa-solid fa-location-dot"></i> Explore</a></li>
        <li><a href="index.html#about">About Us</a></li>
        <li><a href="index.html#contact">Contact Us</a></li>
    </ul><a href="index.html#contact" class="callBtn"><i class="fa-solid fa-phone"></i> Request a call</a>
</nav></header>`;
const footerLinks = ['Explore', 'Services', 'Contact'].map((title, i) => `
    <div class="footerLinks"><h4>${title}</h4><ul>
    ${Array(4).fill(`<li><a href="index.html#${i === 0 ? 'explore' : 'contact'}">Lorem Ipsum</a></li>`).join('')}
    </ul></div>`).join('');
document.querySelector('#siteFooter').innerHTML = `<footer class="footer">
    <div class="newsletter"><div class="container newsletterContent"><h3>Newsletter Signup</h3>
    <form class="newsletterForm demoForm"><input type="email" placeholder="Enter your email" aria-label="Newsletter email" required></form></div></div>
    <div class="container footerGrid">
    <div class="footerAbout">
        <div class="footerLogo">
            <img src="assets/footer-logo.png" alt="Logo">
        </div>
        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod.</p>
    </div>
    ${footerLinks}
</div>
    <div class="copyright">&copy; Lorem Ipsum - All rights reserved</div></footer>`;

// Property data: one record per property
function property(image, status, type, price, area = 1950) {
    return { image, status, type, price, area, beds: 3, baths: 2 };
}
const properties = [
    property('house1.png', 'rent', 'house', 1800),
    property('house2.png', 'sale', 'house', 250000),
    property('house3.png', 'rent', 'house', 2500),
    property('house4.png', 'rent', 'villa', 1900, 1200),
    property('house5.png', 'rent', 'villa', 4000),
    property('house6.png', 'rent', 'house', 2200),
    property('house7.png', 'sale', 'villa', 450000),
    property('house8.png', 'sale', 'house', 350000)
];
const featured = [property('img1.png', 'rent', 'villa', 4000), property('img2.png', 'rent', 'house', 2200), property('img3.png', 'rent', 'villa', 4500), ...properties.slice(0, 4)];
function render(selector, items, template) {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = items.map(template).join('');
}
function createCard(p) {
    return `<a href="property.html?image=${p.image}" class="card">
        <div class="propertyImage"><img src="assets/${p.image}" alt="Light And Modern House">
            <span class="propertyBadge ${p.status}">FOR ${p.status.toUpperCase()}</span>
            <div class="Configuration">
                <span><i class="fa-solid fa-bed"></i> ${p.beds}</span>
                <span><i class="fa-solid fa-shower"></i> ${p.baths}</span>
                <span><i class="fa-solid fa-ruler-combined"></i> ${p.area} m²</span>
            </div></div><h4>Light And Modern House</h4>
        <p class="address"><i class="fa-solid fa-location-dot"></i> 7409 Knollwood Cove, Austin, TX, 78731</p></a>`;
}
render('#exploreGrid', properties, createCard);
render('#featuredGrid', featured.slice(0, 3), createCard);
const service = document.querySelector('#serviceContent');
if (service) service.insertAdjacentHTML('beforeend', [1, 2, 3].map(n => `<div class="serviceItem"><h3>0${n}.</h3><h4>Lorem Ipsum</h4><p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod.</p></div>`).join(''));
const clients = [
    ['David Elson', 'Very professional broker with great apartments selections'],
    ['Stephanie Nicol', 'Very good, they offer the best prices of properties and customer service'],
    ['Allen Jordan', 'Good experience and good customer welcoming reflects level of the broker']
];
render('#testGrid', clients, ([name, review], i) => `<div class="testimonialCard"><img src="assets/client${i+1}.png" alt="${name}"><h4>${name}</h4><p class="reviewDate">7th July 2022</p><p class="reviewText">“${review}”</p></div>`);

// Search and sliders
let statusFilter = '';
const tabs = document.querySelectorAll('.searchTabs button');
function activate(buttons, selected) {
    buttons.forEach(button => button.classList.toggle('active', button === selected));
}
tabs.forEach(tab => tab.addEventListener('click', () => {
    activate(tabs, tab);
    statusFilter = tab.dataset.filter;
}));
document.querySelector('#searchForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const value = id => document.getElementById(id).value;
    const filtered = properties.filter(p => (!statusFilter || p.status === statusFilter)
        && (!value('type') || p.type === value('type')) && (!value('city') || value('city') === 'austin')
        && (!value('beds') || p.beds === Number(value('beds'))) && (!value('budget') || p.price <= Number(value('budget'))));
    render('#exploreGrid', filtered, createCard);
    document.querySelector('#noResults').hidden = filtered.length > 0;
    document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('#loadMore')?.addEventListener('click', () => alert('All available demo properties are displayed.'));
const dots = document.querySelectorAll('.dot');
dots.forEach((dot, i) => dot.addEventListener('click', () => {
    activate(dots, dot);
    render('#featuredGrid', [0, 1, 2].map(n => featured[(i+n) % featured.length]), createCard);
}));
document.querySelectorAll('.testArrow').forEach(button => button.addEventListener('click', () => {
    const grid = document.querySelector('#testGrid');
    if (button.dataset.direction === '1') grid.append(grid.firstElementChild);
    else grid.prepend(grid.lastElementChild);
}));
document.querySelectorAll('.demoForm').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Demo submission only. No information has been sent.');
}));

// ============ PROPERTY DETAILS AND GALLERY ============

const mainPhoto = document.querySelector("#mainPhoto");

if (mainPhoto) {

    const image = new URLSearchParams(location.search).get("image");

    const selected = [...properties, ...featured]
        .find(p => p.image === image);

    if (selected) {

        mainPhoto.src = "assets/" + selected.image;

        const status = document.querySelector("#detailStatus");

        status.textContent = "FOR " + selected.status.toUpperCase();

        status.style.backgroundColor =
            selected.status === "sale" ? "#40558A" : "#429283";

        document.querySelector("#detailPrice").textContent =
            "$" + selected.price.toLocaleString("en-US") +
            (selected.status === "rent" ? "/mo" : "");

        const details = {
            ...selected,
            size: selected.area + " m²",
            status: selected.status === "rent" ? "For Rent" : "For Sale",
            type: selected.type === "villa" ? "Villa" : "Shared House"
        };

        document.querySelectorAll("[data-detail]").forEach(element => {
            element.textContent = details[element.dataset.detail];
        });
    }

    // Gallery Images

    const galleryImages = [
        "gallery1.png",
        "kitchen.png",
        "stairs.png",
        "gallery4.png",
        "gallery5.png",
        "gallery6.png"
    ];

    const exterior = mainPhoto.getAttribute("src");

    render("#galleryThumbs", galleryImages, (image, index) => `
        <button type="button" data-index="${index}" aria-label="View photo ${index + 1}">
            <img src="assets/${image}" alt="Property interior ${index + 1}">
        </button>
    `);

    const thumbnails = document.querySelectorAll("#galleryThumbs button");

    let currentPhoto = -1;

    function showPhoto(index) {

        currentPhoto = index;

        mainPhoto.src = index === -1
            ? exterior
            : "assets/" + galleryImages[index];

        thumbnails.forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });
    }

    thumbnails.forEach((button, index) => {
        button.addEventListener("click", () => showPhoto(index));
    });

    document.querySelector("#galleryNext")
        .addEventListener("click", () => {

            const next = currentPhoto === galleryImages.length - 1
                ? -1
                : currentPhoto + 1;

            showPhoto(next);
        });

    // Property Features

    const featureGroups = [
        [
            "Air Conditioning",
            "External Yard",
            "Dryer",
            "Gym",
            "Laundry"
        ],
        [
            "Shared gym",
            "Kitchen Appliances",
            "Outdoor Shower",
            "Two Refrigerators",
            "Club House"
        ],
        [
            "TV Cable",
            "Washer"
        ]
    ];

    render("#propertyFeatures", featureGroups, group => `
        <div class="featureColumn">
            ${group.map(feature => `
                <span>
                    <i class="fa-solid fa-circle-check"></i>
                    ${feature}
                </span>
            `).join("")}
        </div>
    `);
}