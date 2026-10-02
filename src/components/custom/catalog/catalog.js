import { bodyLockToggle, bodyLock } from '@js/common/functions.js';
import './catalog.scss';

// Мега-меню каталога
function initMegaMenu() {
	const megaMenu = document.querySelector('[data-catalog-menu]');

	const menus = document.querySelectorAll('[data-catalog-categories]');

	// Обработчики ховера для открытия меню
	const menuItems = document.querySelectorAll('.catalog-menu__item');
	const isTouchDevice = document.documentElement.hasAttribute('data-fls-touch');
	const supportsHover = window.matchMedia(
		'(any-hover: hover) and (pointer: fine)',
	).matches;

	if (!isTouchDevice && supportsHover) {
		menuItems.forEach((item) => {
			const menu = item.querySelector(':scope > .catalog-menu__menu');
			if (!menu) return;

			let hideTimeout;

			item.addEventListener('mouseenter', () => {
				clearTimeout(hideTimeout);
				menu.classList.add('active');
			});

			item.addEventListener('mouseleave', () => {
				hideTimeout = setTimeout(() => {
					menu.classList.remove('active');
				}, 150);
			});

			// Скрываем меню при уходе мыши с родительского элемента
			const parentMenu = item.closest(
				'[data-catalog-menu-main], [data-catalog-menu-details], [data-catalog-menu-subcategory]',
			);
			if (parentMenu) {
				parentMenu.addEventListener('mouseleave', () => {
					menu.classList.remove('active');
				});
			}
		});
	}

	for (let menu of menus) {
		menu.addEventListener('click', (e) => {
			const target = e.target;
			const button = target.closest('.catalog-menu__arrow');

			if (!button) return;

			e.preventDefault();
			e.stopPropagation();

			const parent = button.closest('.catalog-menu__item');
			const subMenu = parent.querySelector('.catalog-menu__menu');

			// Получаем название категории из .catalog-menu__main-title
			const categoryTitle = parent.querySelector('.catalog-menu__main-title');
			const categoryName = categoryTitle
				? categoryTitle.textContent.trim()
				: '';

			// Находим кнопку "назад" в подменю и устанавливаем текст
			const backButton = subMenu.querySelector(
				'[data-catalog-menu-back] [data-back-text]',
			);
			if (backButton && categoryName) {
				backButton.textContent = categoryName;
			}

			// Сбрасываем все активные классы в текущем меню
			const currentMenu = button.closest('[data-catalog-categories]');
			currentMenu
				.querySelectorAll('.catalog-menu__item.active')
				.forEach((item) => {
					item.classList.remove('active');
				});
			currentMenu
				.querySelectorAll('.catalog-menu__menu.active')
				.forEach((menu) => {
					menu.classList.remove('active');
				});

			// Активируем текущий элемент и его подменю
			parent.classList.add('active');
			subMenu.classList.add('active');
		});
	}

	if (!megaMenu) return;

	const catalogButtons = document.querySelectorAll(
		'[data-catalog-menu-button]',
	);

	const backButtons = document.querySelectorAll('[data-catalog-menu-back]');
	const closeButtons = document.querySelectorAll('[data-catalog-menu-close]');

	// Функция для сброса всех активных классов во вложенных меню
	function resetAllSubmenus() {
		const activeMenus = megaMenu.querySelectorAll('.catalog-menu__menu.active');
		activeMenus.forEach((menu) => {
			menu.classList.remove('active');
		});

		// Сбрасываем текст кнопок "назад" на значения по умолчанию
		const backButtonsText = megaMenu.querySelectorAll('[data-back-text]');
		backButtonsText.forEach((button) => {
			button.textContent = 'Назад';
		});
	}

	function toggleCategoryMenu() {
		if (megaMenu.classList.contains('active')) {
			resetAllSubmenus();
			bodyLockToggle();
			megaMenu.classList.remove('active');
		} else {
			bodyLock();
			megaMenu.classList.add('active');
		}
	}

	catalogButtons.forEach((button) => {
		button.addEventListener('click', (e) => {
			toggleCategoryMenu();
		});
	});

	// Обработчик кнопок закрытия (крестик)
	closeButtons.forEach((button) => {
		button.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();

			resetAllSubmenus();
			megaMenu.classList.remove('active');
			bodyLockToggle();
		});
	});

	// Обработчик кнопок "назад"
	backButtons.forEach((button) => {
		button.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();

			// Находим текущее активное меню
			const currentMenu = button.closest('.catalog-menu__menu');
			if (!currentMenu) return;

			// Снимаем активный класс у текущего меню
			currentMenu.classList.remove('active');

			// Если это главное меню каталога — закрываем каталог и сбрасываем все подменю
			if (currentMenu.classList.contains('catalog-menu__menu_main')) {
				resetAllSubmenus();
				megaMenu.classList.remove('active');
				bodyLockToggle();
			}
		});
	});
}

// Инициализация после загрузки DOM
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initMegaMenu);
} else {
	initMegaMenu();
}
