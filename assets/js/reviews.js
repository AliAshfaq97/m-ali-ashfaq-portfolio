function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function createReviewCard({ name, rating, text }) {
    const card = document.createElement('div');
    card.className = 'review-card-item';
    const stars = Array.from({ length: 5 }, (_, index) =>
        `<i class="${index < rating ? 'fa-solid' : 'fa-regular'} fa-star"></i>`
    ).join('');
    card.innerHTML = `
        <div class="review-card-header">
            <span class="reviewer-name">${escapeHtml(name)}</span>
            <div class="review-stars">${stars}</div>
        </div>
        <p class="review-card-text">${escapeHtml(text)}</p>
    `;
    return card;
}

function setRating(rating) {
    document.getElementById('selectedRatingValue').value = rating;
    document.querySelectorAll('#starRatingSelect i').forEach((star, index) => {
        star.classList.toggle('selected', index < rating);
        star.classList.toggle('fa-solid', index < rating);
        star.classList.toggle('fa-regular', index >= rating);
    });
}

function submitUserReview(event) {
    event.preventDefault();
    const nameInput = document.getElementById('reviewAuthorName');
    const textInput = document.getElementById('reviewTextContent');
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    if (!name || !text) return;

    const rating = Number(document.getElementById('selectedRatingValue').value);
    document.getElementById('reviewsListContainer').prepend(createReviewCard({ name, rating, text }));
    nameInput.value = '';
    textInput.value = '';
    setRating(5);
    alert('Shukriya! Aapka review kamyabi ke sath add ho gaya hai.');
}

const reviewsContainer = document.getElementById('reviewsListContainer');
window.initialReviews.forEach(review => reviewsContainer.append(createReviewCard(review)));
