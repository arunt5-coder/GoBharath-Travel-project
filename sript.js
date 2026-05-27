// Mock data to test the UI before the backend is ready
const mockData = [
    { id: 'rajasthan', name: 'Rajasthan', desc: 'The land of kings and palaces.', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400' },
    { id: 'kerala', name: 'Kerala', desc: "God's own country with serene backwaters.", img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400' },
    { id: 'goa', name: 'Goa', desc: 'Beautiful beaches and vibrant nightlife.', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400' }
];

const container = document.getElementById('state-container');

function displayStates(states) {
    container.innerHTML = states.map(state => `
        <div class="card">
            <div class="card-img" style="background-image: url('${state.img}')"></div>
            <div class="card-content">
                <h3>${state.name}</h3>
                <p>${state.desc}</p>
                <a href="/state/${state.id}" class="btn">Explore More</a>
            </div>
        </div>
    `).join('');
}

// Initial Render
displayStates(mockData);

// Basic Search Logic
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = mockData.filter(s => s.name.toLowerCase().includes(term));
    displayStates(filtered);
});