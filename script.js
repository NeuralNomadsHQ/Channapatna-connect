const artisans = [
    {
        name: "Ramesh",
        work: "Traditional Wooden Toy Maker",
        location: "Channapatna",
        image: "ramesh.jpg"
    },
    {
        name: "Suresh",
        work: "Handcrafted Wooden Toys",
        location: "Channapatna",
        image: "suresh.jpg"
    },
    {
        name: "Lakshmi",
        work: "Traditional Toy Artist",
        location: "Channapatna",
        image: "lakshmi.jpg"
    }
];

artisanList.innerHTML = artisans.map(artisan => `
    <div class="card">
        <img src="${artisan.image}" alt="${artisan.name}">
        <h3>${artisan.name}</h3>
        <p>${artisan.work}</p>
        <p>${artisan.location}</p>
        <button onclick="contactArtisan('${artisan.name}')">
            Contact
        </button>
    </div>
`).join("");
        </button>
    </div>
`).join("");

function contactArtisan(name) {
    alert("You selected artisan: " + name);
}

function showRegistration() {
    document.getElementById("artisan-form").style.display = "block";
}

function submitRegistration(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Registration successful! Welcome " + name);

    document.getElementById("artisan-form").reset();
}
