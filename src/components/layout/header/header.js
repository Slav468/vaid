import './header.scss';

// Создаём элемент "Ещё"
function createDrop(menuList) {
	const li = document.createElement('li');
	li.className = 'navigation__item navigation__drop';
	li.setAttribute('data-navigation-group', '');

	li.innerHTML = `
        <a href="#" class="navigation__link navigation__drop-toggle">
            <span class='navigation__text'>Ещё</span>
            <span class='navigation__icon'>
            	<svg width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M4.16667 4.16667L0 0H8.33333L4.16667 4.16667Z" fill="currentColor"/>
							</svg>
            </span>
        </a>
        <ul class="navigation__drop-list"></ul>
    `;

	return li;
}

function hideMenuItem() {
	const menus = document.querySelectorAll('.navigation-catalog');

	for (let menu of menus) {
		const list = menu.querySelector('.navigation__list');
		if (!list) continue;

		// Ищем drop или создаём, если его нет
		let drop = list.querySelector('[data-navigation-group]');
		if (!drop) {
			drop = createDrop(list);
			list.appendChild(drop);
		}

		const dropList = drop.querySelector('.navigation__drop-list');

		// Перед перерасчётом возвращаем все элементы обратно
		while (dropList.firstChild) {
			list.insertBefore(dropList.firstChild, drop);
		}

		// Drop скрыт перед расчётом ширины
		drop.style.display = 'none';

		const containerWidth = list.getBoundingClientRect().width;

		const getTotalWidth = () =>
			Array.from(list.children)
				.filter((el) => el.getBoundingClientRect().width > 0)
				.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);

		// Если всё помещается — drop скрыт
		if (getTotalWidth() <= containerWidth) {
			drop.style.display = 'none';
			return;
		}

		// Включаем drop
		drop.style.display = 'flex';

		// Переносим элементы
		let safety = 200;
		while (getTotalWidth() > containerWidth && safety-- > 0) {
			const items = Array.from(list.children).filter(
				(el) => el.getBoundingClientRect().width > 0,
			);

			const lastVisible = items[items.length - 2]; // перед drop
			if (!lastVisible) break;

			dropList.prepend(lastVisible);
		}

		// Проверяем, выходит ли drop-list за правый край вьюпорта
		const dropListRect = dropList.getBoundingClientRect();
		const viewportPadding = 16; // паддинг контейнера
		const viewportRight = window.innerWidth - viewportPadding;

		if (dropListRect.right > viewportRight) {
			// Сдвигаем список влево, чтобы он не выходил за край
			const overflow = dropListRect.right - viewportRight;
			dropList.style.right = `-${overflow}px`;
			dropList.style.left = 'auto';
		}
	}
}

// Управление открытием/закрытием drop
function initDropToggle() {
	document.addEventListener('click', (e) => {
		const drop = document.querySelector('.navigation__drop');
		if (!drop) return;

		const toggle = e.target.closest('.navigation__drop-toggle');

		// Клик по кнопке "Ещё"
		if (toggle) {
			e.preventDefault();
			drop.classList.toggle('is-open');
			return;
		}

		// Клик вне — закрыть
		if (!drop.contains(e.target)) {
			drop.classList.remove('is-open');
		}
	});

	// ESC закрывает
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') {
			const drop = document.querySelector('.navigation__drop');
			if (drop) drop.classList.remove('is-open');
		}
	});
}

// Throttle
function throttle(func, delay) {
	let last = 0;
	return (...args) => {
		const now = Date.now();
		if (now - last >= delay) {
			last = now;
			func(...args);
		}
	};
}

window.addEventListener('load', () => {
	hideMenuItem();
	initDropToggle();
	window.addEventListener('resize', throttle(hideMenuItem, 200));
});
