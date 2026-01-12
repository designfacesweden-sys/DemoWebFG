// Product Data - Easy to expand to 200+ products
const productsData = [
    {
        id: 1,
        name: "PVC Fönster",
        category: "fonster",
        price: 4500,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&q=80",
        badge: "Populär",
        description: "Energisnåla fönster med 3-glas"
    },
    {
        id: 2,
        name: "Ytterdörrar",
        category: "dorrar",
        price: 8500,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop&q=80",
        description: "Säkra och energisnåla ytterdörrar"
    },
    {
        id: 3,
        name: "Terrassdörr",
        category: "dorrar",
        price: 12000,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80",
        badge: "Nyhet",
        description: "Stora skjutdörrar för maximalt ljusinsläpp"
    },
    {
        id: 4,
        name: "Solskydd",
        category: "solskydd",
        price: 3500,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&q=80",
        description: "Markiser & Persienner"
    },
    {
        id: 5,
        name: "Garageportar",
        category: "ovrigt",
        price: 15000,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop&q=80",
        description: "Automatiska garageportar"
    },
    {
        id: 6,
        name: "Glasräcke",
        category: "ovrigt",
        price: 6000,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80",
        description: "Moderna glasräcken"
    },
    {
        id: 7,
        name: "Trä Fönster",
        category: "fonster",
        price: 5500,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&q=80",
        description: "Klassiska träfönster"
    },
    {
        id: 8,
        name: "Aluminiumfönster",
        category: "fonster",
        price: 6500,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop&q=80",
        description: "Moderna aluminiumfönster"
    },
    {
        id: 9,
        name: "Vikdörrar",
        category: "dorrar",
        price: 11000,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80",
        description: "Flexibla vikdörrar"
    },
    {
        id: 10,
        name: "Takfönster",
        category: "fonster",
        price: 8000,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&q=80",
        description: "Ljusinsläpp från tak"
    },
    {
        id: 11,
        name: "Terrassmarkis",
        category: "solskydd",
        price: 4500,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop&q=80",
        description: "Automatiska terrassmarkiser"
    },
    {
        id: 12,
        name: "Fönstermarkis",
        category: "solskydd",
        price: 2800,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80",
        description: "Skydd för fönster"
    }
];

// Generate more products for demo (can be replaced with real data)
function generateProducts(count) {
    const categories = ["fonster", "dorrar", "solskydd", "ovrigt"];
    const images = [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80"
    ];
    
    for (let i = productsData.length + 1; i <= count; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        productsData.push({
            id: i,
            name: `Produkt ${i}`,
            category: category,
            price: Math.floor(Math.random() * 15000) + 3000,
            image: images[Math.floor(Math.random() * images.length)],
            description: `Beskrivning för produkt ${i}`
        });
    }
}

// Initialize with 200+ products
generateProducts(200);

