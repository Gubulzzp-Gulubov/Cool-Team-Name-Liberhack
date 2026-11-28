document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const categoryButtons = document.querySelectorAll('.pill-btn');
  const resultsContainer = document.getElementById('resultsContainer');

  
  const listings = [
    { id: 1, title: 'Vintage Leather Trench Coat', type: 'Rent', category: 'Clothes', price: '$18 / day' },
    { id: 2, title: 'Y2K Cargo Pants & Corset Set', type: 'Rent', category: 'Clothes', price: '$15 / day' },
    { id: 3, title: 'Airbrush Kit & Compressor', type: 'Rent', category: 'Art Tools', price: '$25 / day' },
    { id: 4, title: 'Wooden Easel + Oil Paint Set', type: 'Rent', category: 'Art Tools', price: '$12 / day' },
    { id: 5, title: 'Custom Fine-Line Flash Tattoo', type: 'Service', category: 'Tattoos', price: 'From $80' },
    { id: 6, title: 'Cyber Sigilism Hand-Poke Session', type: 'Service', category: 'Tattoos', price: 'From $95' },
    { id: 7, title: 'Vivid Split-Dye & Wolf Cut', type: 'Service', category: 'Hair', price: '$65' },
    { id: 8, title: 'Editorial Braids & Styling', type: 'Service', category: 'Hair', price: '$50' }
  ];

  let activeCategory = '';

 
  function renderListings(items) {
    resultsContainer.innerHTML = '';

    if (items.length === 0) {
      resultsContainer.innerHTML = '<p class="no-results">No matches found. Try another keyword!</p>';
      return;
    }

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `
        <div>
          <span class="item-badge">${item.type} • ${item.category}</span>
          <h3>${item.title}</h3>
          <p class="item-price">${item.price}</p>
        </div>
        <button class="book-btn" data-id="${item.id}">
          ${item.type === 'Rent' ? 'Rent Now' : 'Book Service'}
        </button>
      `;
      resultsContainer.appendChild(card);
    });
  }

  
  function filterListings() {
    const query = searchInput.value.toLowerCase().trim();

   
    if (!query && !activeCategory) {
      resultsContainer.innerHTML = '';
      return;
    }

    const filtered = listings.filter(item => {
      const matchesCategory = activeCategory ? item.category === activeCategory : true;
      const matchesText = item.title.toLowerCase().includes(query) ||
                          item.category.toLowerCase().includes(query);
      return matchesCategory && matchesText;
    });

    renderListings(filtered);
  }

  
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      const clickedCategory = button.getAttribute('data-category');

      
      if (activeCategory === clickedCategory) {
        activeCategory = '';
        button.classList.remove('active');
      } else {
        activeCategory = clickedCategory;
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      }

      filterListings();
    });
  });

  
  searchInput.addEventListener('input', filterListings);

  
  resultsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('book-btn')) {
      const itemId = Number(event.target.getAttribute('data-id'));
      const selectedItem = listings.find(item => item.id === itemId);
      if (selectedItem) {
        alert(`Request started for: ${selectedItem.title} (${selectedItem.price})`);
      }
    }
  });
});
