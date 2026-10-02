import './card.scss';

document.addEventListener('click', (e) => {
	const target = e.target;
	const card = target.closest('.card');
	const preview = target.closest('.card-hover__button_eye');

	if (!card || !preview) return;

	const cardPopup = document.querySelector('[data-fls-popup="product"]');
	if (!cardPopup) throw new Error('Попап для товара не нашелся');

	const popupContent = cardPopup.querySelector('[data-fls-popup-content]');
	const id = preview.dataset.id;

	//  Если нет ID — показываем ошибку и выходим
	if (!id) {
		popupContent.innerHTML = `
            <div class="popup-error">
                Ошибка загрузки данных
            </div>
        `;
		return;
	}

	sendRequest(id, popupContent);
});

const fetchUrl = '/assets/tpl/ajax.php';

async function sendRequest(id, popupContent) {
	// Очищаем попап
	popupContent.innerHTML = '';

	// Лоадер
	popupContent.innerHTML = `
        <div class="popup-loader">
            <div class="spinner"></div>
        </div>
    `;

	try {
		const response = await fetch(fetchUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: `act=quick_view&id=${encodeURIComponent(id)}`,
		});

		const text = await response.text();

		// Вставляем данные
		popupContent.innerHTML = text || '';
		window.initPopupSlider?.(popupContent);
	} catch {
		popupContent.innerHTML = `
            <div class="popup-error">
                Ошибка загрузки данных
            </div>
        `;
	}
}
