const artisans = [
    {
        name: "Ramesh",
        work: "Traditional Wooden Toy Maker",
        location: "Channapatna"
    },
    {
        name: "Suresh",
        work: "Handcrafted Wooden Toys",
        location: "Channapatna"
    },
    {
        name: "Lakshmi",
        work: "Traditional Toy Artist",
        location: "Channapatna"
    }
];

const artisanList = document.getElementById("artisan-list");

artisanList.innerHTML = artisans.map(artisan => `
    <div class="card">
        <h3>${artisan.name}</h3>
        <p>${artisan.work}</p>
        <p>${artisan.location}</p>
        <button onclick="contactArtisan('${artisan.name}')">
            Contact
        </button>
    </div>
`).join("");

function contactArtisan(name) {
    alert("You selected artisan: " + name);
}

function showRegistration() {
    let name = prompt("Enter your name:");
    let phone = prompt("Enter your phone number:");
    let location = prompt("Enter your location:");
    let toy = prompt("What toys do you make?");

    if (name && phone && location && toy) {
        alert("Registration submitted successfully! Welcome " + name);
    } else {
        alert("Please enter all details.");
    }
}