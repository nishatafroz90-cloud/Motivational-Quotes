// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // DOM Elements
    const quotesGrid = document.getElementById('quotesGrid');
    const filtersContainer = document.getElementById('filters');
    const searchInput = document.getElementById('searchInput');
    const randomBtn = document.getElementById('randomBtn');
    const noResultsMsg = document.getElementById('no-results');

    // Extract unique categories from data
    const categories = ['All', ...new Set(quotes.map(q => q.category))];
    let currentCategory = 'All';
    let currentSearchTerm = '';

    // Initialize Application
    init();

    function init() {
        renderFilters();
        renderQuotes(quotes);
        setupEventListeners();
    }

    // Function to map category name to CSS class
    function getCategoryClass(catName) {
        if (catName === 'Life Lessons') return 'cat-life';
        return `cat-${catName.toLowerCase()}`;
    }

    // Render Filter Buttons
    function renderFilters() {
        filtersContainer.innerHTML = '';
        categories.forEach(category => {
            const btn = document.createElement('button');
            btn.className = `filter-btn ${category === 'All' ? 'active' : ''}`;
            btn.textContent = category;
            btn.dataset.category = category;

            btn.addEventListener('click', (e) => {
                // Update styling
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                // Update state
                currentCategory = category;
                filterAndRender();
            });

            filtersContainer.appendChild(btn);
        });
    }

    // Render Quotes to the Grid
    function renderQuotes(dataToRender) {
        quotesGrid.innerHTML = ''; // Clear grid

        if (dataToRender.length === 0) {
            noResultsMsg.classList.remove('hidden');
            return;
        } else {
            noResultsMsg.classList.add('hidden');
        }

        const bgImages = ['bg1.png', 'bg2.png', 'bg3.png'];

        dataToRender.forEach((quote, index) => {
            const delay = Math.min(index * 0.1, 1); // Staggered delay for animation max 1s
            const card = document.createElement('div');
            card.className = 'quote-card fade-in';
            card.style.animationDelay = `${delay}s`;

            // Randomly select a background image
            const randomBg = bgImages[index % bgImages.length];
            card.style.backgroundImage = `linear-gradient(rgba(10, 10, 15, 0.7), rgba(10, 10, 15, 0.85)), url('${randomBg}')`;

            // Add category badge matching the gradient based on category name
            const badgeClass = getCategoryClass(quote.category);

            card.innerHTML = `
                <div class="category-badge ${badgeClass}">${quote.category}</div>
                <div class="card-content">
                    <p class="quote-text">"${quote.text}"</p>
                </div>
                <div class="quote-footer">
                    <span class="quote-author">${quote.author}</span>
                    ${quote.book ? `<span class="quote-source">${quote.book}</span>` : ''}
                </div>
            `;

            // Optional click effect to copy to clipboard (Premium interaction)
            card.addEventListener('click', () => {
                navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);

                // Brief feedback
                const authorNode = card.querySelector('.quote-author');
                const originalText = authorNode.textContent;
                authorNode.textContent = "Copied to clipboard!";
                authorNode.style.color = "#38ef7d";
                setTimeout(() => {
                    authorNode.textContent = originalText;
                    authorNode.style.color = "#fff";
                }, 1500);
            });

            quotesGrid.appendChild(card);
        });
    }

    // Main Filter Logic
    function filterAndRender() {
        let filtered = quotes;

        // Filter by Category
        if (currentCategory !== 'All') {
            filtered = filtered.filter(q => q.category === currentCategory);
        }

        // Filter by Search Term
        if (currentSearchTerm) {
            const term = currentSearchTerm.toLowerCase();
            filtered = filtered.filter(q =>
                q.text.toLowerCase().includes(term) ||
                q.author.toLowerCase().includes(term) ||
                (q.book && q.book.toLowerCase().includes(term))
            );
        }

        renderQuotes(filtered);
    }

    // Setup Event Listeners
    function setupEventListeners() {

        // Listen to Input Changes
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value;
            filterAndRender();
        });

        // Listen for Random Button Click
        randomBtn.addEventListener('click', () => {
            // Pick a random quote from the currently filtered list or entire list?
            // Let's pick from the entire list and reset filters.

            const randomIndex = Math.floor(Math.random() * quotes.length);
            const randomQuote = quotes[randomIndex];

            // Reset search input
            searchInput.value = '';
            currentSearchTerm = '';

            // Reset category filters to All visually
            document.querySelectorAll('.filter-btn').forEach(b => {
                if (b.dataset.category === 'All') b.classList.add('active');
                else b.classList.remove('active');
            });
            currentCategory = 'All';

            // Show just that quote for a 'surprise'
            renderQuotes([randomQuote]);
        });
    }
});
