const artisans = [
    {
        name: "Ramesh",
        location: "Channapatna",
        experience: "15 years",
        craft: "Wooden spinning tops"
    },
    {
        name: "Suresh",
        location: "Channapatna",
        experience: "10 years",
        craft: "Wooden dolls"
    },
    {
        name: "Lakshmi",
        location: "Channapatna",
        experience: "12 years",
        craft: "Educational wooden toys"
    }
];

const artisanList = document.getElementById("artisan-list");

artisans.forEach(artisan => {
    artisanList.innerHTML += `
        <div class="card">
            <h3>${artisan.name}</h3>
            <p>Location: ${artisan.location}</p>
            <p>Experience: ${artisan.experience}</p>
            <p>Speciality: ${artisan.craft}</p>
            <button onclick="contactArtisan('${artisan.name}')">
                Contact Artisan
            </button>
        </div>
    `;
});

function contactArtisan(name) {
    alert("You selected artisan: " + name);
}

function showRegistration() {
    alert("Artisan registration coming soon!");
}