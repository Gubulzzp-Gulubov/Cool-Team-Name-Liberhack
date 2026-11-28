const searchInput = document.getElementById('searchInput');
const items = document.querySelectorAll('#itemList .item');
const noResults = document.getElementById('noResults');

searchInput.addEventListener('input', function () {
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  items.forEach(function (item) {
    const text = item.textContent.toLowerCase();

    if (text.includes(query)) {
      item.style.display = '';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });

 
  if (visibleCount === 0) {
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
  }
});
