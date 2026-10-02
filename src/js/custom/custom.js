const favorites = document.querySelectorAll('[data-button-favorite]');

if (!favorites) {
	console.log('no favorites');
} else {
	for (let favorite of favorites) {
		favorite.addEventListener('click', (e) => {
			e.preventDefault();
			favorite.classList.toggle('active');
		});
	}
}
