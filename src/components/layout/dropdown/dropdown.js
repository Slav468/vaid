import './dropdown.scss';

function initDropdowns() {
	const dropdowns = document.querySelectorAll('[data-fls-dropdown]');

	dropdowns.forEach((dropdown) => {
		const toggle = dropdown.querySelector('[data-fls-dropdown-toggle]');
		const toggleText = toggle.querySelector('.dropdown__text');

		const menu = dropdown.querySelector('[data-fls-dropdown-menu]');
		const items = dropdown.querySelectorAll('[data-fls-dropdown-item]');

		let appliedDefault = false;

		// -------------------------------------
		// Вариант 2: default через data-value
		// -------------------------------------
		const defaultValue = toggle.dataset.flsDropdownValue;
		if (defaultValue) {
			const match = [...items].find(
				(item) => item.dataset.flsDropdownValue === defaultValue,
			);

			if (match) {
				const itemText =
					match.querySelector('.dropdown__item-text')?.textContent.trim() ||
					match.textContent.trim();

				toggleText.textContent = itemText;

				// 🔥 кастомный value
				toggle.dataset.flsDropdownSelected = defaultValue;

				appliedDefault = true;
			}
		}

		// -------------------------------------
		// Вариант 1: default через data-default
		// -------------------------------------
		if (!appliedDefault) {
			const defaultItem = dropdown.querySelector('[data-fls-dropdown-default]');
			if (defaultItem) {
				const itemText =
					defaultItem
						.querySelector('.dropdown__item-text')
						?.textContent.trim() || defaultItem.textContent.trim();

				toggleText.textContent = itemText;

				// 🔥 кастомный value
				if (defaultItem.dataset.flsDropdownValue) {
					toggle.dataset.flsDropdownSelected =
						defaultItem.dataset.flsDropdownValue;
				}

				appliedDefault = true;
			}
		}

		// -------------------------------------
		// Вариант 3: fallback — первый пункт
		// -------------------------------------
		if (!appliedDefault && items.length > 0) {
			const first = items[0];
			const itemText =
				first.querySelector('.dropdown__item-text')?.textContent.trim() ||
				first.textContent.trim();

			toggleText.textContent = itemText;

			// 🔥 кастомный value
			if (first.dataset.flsDropdownValue) {
				toggle.dataset.flsDropdownSelected = first.dataset.flsDropdownValue;
			}
		}

		// -------------------------------------
		// Открытие/закрытие меню + toggle.open
		// -------------------------------------
		toggle.addEventListener('click', (e) => {
			e.stopPropagation();

			const isOpen = menu.classList.toggle('open');
			toggle.classList.toggle('open', isOpen);
		});

		// -------------------------------------
		// Выбор пункта (меняем текст + кастомный value)
		// -------------------------------------
		items.forEach((item) => {
			item.addEventListener('click', () => {
				const itemText =
					item.querySelector('.dropdown__item-text')?.textContent.trim() ||
					item.textContent.trim();

				toggleText.textContent = itemText;

				// 🔥 обновляем кастомный value
				if (item.dataset.flsDropdownValue) {
					toggle.dataset.flsDropdownSelected = item.dataset.flsDropdownValue;
				}

				menu.classList.remove('open');
				toggle.classList.remove('open');
			});
		});

		// -------------------------------------
		// Клик вне dropdown
		// -------------------------------------
		document.addEventListener('click', (e) => {
			if (!dropdown.contains(e.target)) {
				menu.classList.remove('open');
				toggle.classList.remove('open');
			}
		});
	});
}

if (document.querySelector('[data-fls-dropdown]')) {
	initDropdowns();
}
