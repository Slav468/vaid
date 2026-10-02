// Підключення функціоналу "Чортоги Фрілансера"
import {
	addTouchAttr,
	bodyLockStatus,
	bodyLockToggle,
	bodyUnlock,
	FLS,
} from '@js/common/functions.js';

import './menu.scss';

export function menuInit() {
	const menuListArrow = document.querySelector('.menu-list__arrow');
	const catalogMenu = document.querySelector('[data-catalog-menu]');
	const menuCloseButtons = document.querySelectorAll('[data-fls-menu]');

	if (menuListArrow) {
		menuListArrow.addEventListener('click', function (e) {
			e.preventDefault();
			e.stopPropagation();

			// Только для мобильного
			if (window.innerWidth <= 768) {
				const catalogMenu = document.querySelector('[data-catalog-menu]');
				if (catalogMenu && !catalogMenu.classList.contains('active')) {
					bodyLockToggle();
					catalogMenu.classList.add('active');
					menuListArrow.classList.add('active');

					// Получаем текст из .menu-list__link и устанавливаем для кнопки "назад"
					const catalogLink = document.querySelector('.menu-list__link');
					const catalogText = catalogLink
						? catalogLink.textContent.trim()
						: 'Каталог';

					// Находим кнопку "назад" в главном меню каталога
					const mainMenuBackButton = catalogMenu.querySelector(
						'.catalog-menu__menu_main [data-catalog-menu-back] [data-back-text]',
					);
					if (mainMenuBackButton) {
						mainMenuBackButton.textContent = catalogText;
					}
				}
			}
		});
	}

	// Обработчик для кнопок меню (открытие/закрытие)
	menuCloseButtons.forEach((button) => {
		button.addEventListener('click', function (e) {
			// Если это кнопка в header (открытие меню) - пропускаем стандартное поведение
			if (!document.documentElement.hasAttribute('data-fls-menu-open')) {
				return;
			}

			e.preventDefault();
			e.stopPropagation();

			// Закрываем каталог и сбрасываем все подменю
			if (catalogMenu && catalogMenu.classList.contains('active')) {
				const activeMenus = catalogMenu.querySelectorAll(
					'.catalog-menu__menu.active',
				);
				activeMenus.forEach((menu) => {
					menu.classList.remove('active');
				});
				catalogMenu.classList.remove('active');
			}

			// Закрываем мобильное меню
			if (document.documentElement.hasAttribute('data-fls-menu-open')) {
				document.documentElement.removeAttribute('data-fls-menu-open');
				bodyUnlock();
			}
		});
	});

	// Открытие мобильного меню при клике на иконку в header
	document.addEventListener('click', function (e) {
		const target = e.target.closest('[data-fls-menu]');
		if (
			target &&
			!document.documentElement.hasAttribute('data-fls-menu-open')
		) {
			if (bodyLockStatus) {
				bodyLockToggle();
				document.documentElement.setAttribute('data-fls-menu-open', '');
			}
		}
	});
}

document.querySelector('[data-fls-menu]')
	? window.addEventListener('load', menuInit)
	: null;
