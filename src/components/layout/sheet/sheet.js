import {
	bodyLock,
	bodyUnlock,
	bodyLockStatus,
} from '@js/common/functions.js';

import './sheet.scss';

// Класс Sheet
class Sheet {
	constructor(options) {
		let config = {
			logging: true,
			init: true,
			// Атрибуты
			attributeOpenButton: 'data-fls-sheet-link',
			attributeMain: 'data-fls-sheet',
			// Классы
			classes: {
				sheet: 'sheet',
				sheetActive: 'active',
				bodyOpen: 'sheet-open',
			},
			// Настройки
			closeOnOverlay: true,
			closeOnEsc: true,
			closeOnSwipe: true,
			swipeThreshold: 60,
			bodyLock: true,
			overlayOpacity: 0.4,
			// События
			on: {
				beforeOpen: function (sheet) {},
				afterOpen: function (sheet) {},
				beforeClose: function (sheet) {},
				afterClose: function (sheet) {},
			},
		};

		this.options = {
			...config,
			...options,
			classes: {
				...config.classes,
				...options?.classes,
			},
			on: {
				...config.on,
				...options?.on,
			},
		};

		this.isOpen = false;
		this.currentSheet = null;
		this.previousSheet = null;
		this.sheets = [];

		this.options.init ? this.initSheets() : null;
	}

	initSheets() {
		this.sheets = Array.from(document.querySelectorAll(`[${this.options.attributeMain}]`));

		this.eventsSheet();
	}

	// Получить все sheet
	getSheets() {
		return this.sheets;
	}

	// Найти sheet по селектору
	getSheet(selector) {
		if (typeof selector === 'string') {
			return document.querySelector(`[${this.options.attributeMain}="${selector}"]`);
		}
		if (typeof selector === 'number') {
			return this.sheets[selector];
		}
		return selector;
	}

	// Найти sheet по индексу
	getSheetByIndex(index) {
		return this.sheets[index];
	}

	// Получить количество sheet
	getSheetsCount() {
		return this.sheets.length;
	}

	eventsSheet() {
		// Открытие
		document.addEventListener('click', (e) => {
			const btn = e.target.closest(`[${this.options.attributeOpenButton}]`);
			if (!btn) return;

			e.preventDefault();
			e.stopPropagation();

			const sheetSelector = btn.getAttribute(this.options.attributeOpenButton);
			const sheet = document.querySelector(
				`[${this.options.attributeMain}="${sheetSelector}"]`,
			);
			if (!sheet) {
				return;
			}

			this.open(sheet);
		});

		// Закрытие по клику на overlay
		document.addEventListener('click', (e) => {
			if (!this.options.closeOnOverlay) return;

			if (
				e.target.closest(`[${this.options.attributeOpenButton}]`) ||
				e.target.closest(`.${this.options.classes.sheet}`)
			)
				return;

			if (!document.body.classList.contains(this.options.classes.bodyOpen)) return;

			const sheet = document.querySelector(
				`[${this.options.attributeMain}].${this.options.classes.sheet}.${this.options.classes.sheetActive}`,
			);
			if (!sheet) return;

			this.close(sheet);
		});

		// Закрытие по ESC
		document.addEventListener('keydown', (e) => {
			if (!this.options.closeOnEsc) return;

			if (
				e.code === 'Escape' &&
				document.body.classList.contains(this.options.classes.bodyOpen)
			) {
				const sheet = document.querySelector(
					`[${this.options.attributeMain}].${this.options.classes.sheet}.${this.options.classes.sheetActive}`,
				);
				if (sheet) {
					this.close(sheet);
				}
			}
		});

		// Свайп вниз
		let touchStartY = 0;
		let touchCurrentY = 0;

		document.addEventListener(
			'touchstart',
			(e) => {
				if (!this.options.closeOnSwipe) return;

				const drag = e.target.closest('.sheet__drag');
				if (!drag) return;

				const sheet = drag.closest(
					`.${this.options.classes.sheet}.${this.options.classes.sheetActive}`,
				);
				if (!sheet) return;

				const container = sheet.querySelector('.sheet__container');
				const content = sheet.querySelector('.sheet__content');

				if (content.scrollTop !== 0) return;

				touchStartY = e.touches[0].clientY;
				container.dataset.dragging = '1';
				container.style.transition = 'none';
			},
			{ passive: true },
		);

		document.addEventListener(
			'touchmove',
			(e) => {
				if (!this.options.closeOnSwipe) return;

				const drag = e.target.closest('.sheet__drag');
				if (!drag) return;

				const sheet = drag.closest(
					`.${this.options.classes.sheet}.${this.options.classes.sheetActive}`,
				);
				if (!sheet) return;

				const container = sheet.querySelector('.sheet__container');

				if (container.dataset.dragging !== '1') return;

				touchCurrentY = e.touches[0].clientY;
				const diff = touchCurrentY - touchStartY;

				if (diff > 0) {
					container.style.transform = `translateY(${diff}px)`;

					const opacity = Math.max(0, this.options.overlayOpacity - diff / 600);
					document.body.style.setProperty('--sheet-overlay-opacity', opacity);
				}
			},
			{ passive: true },
		);

		document.addEventListener('touchend', (e) => {
			if (!this.options.closeOnSwipe) return;

			const drag = e.target.closest('.sheet__drag');
			if (!drag) return;

			const sheet = drag.closest(
				`.${this.options.classes.sheet}.${this.options.classes.sheetActive}`,
			);
			if (!sheet) return;

			const container = sheet.querySelector('.sheet__container');

			if (container.dataset.dragging !== '1') return;

			container.dataset.dragging = '0';
			container.style.transition = 'transform .25s ease';

			const diff = touchCurrentY - touchStartY;

			if (diff > this.options.swipeThreshold) {
				this.close(sheet);
			} else {
				container.style.transform = 'translateY(0)';
				document.body.style.setProperty(
					'--sheet-overlay-opacity',
					this.options.overlayOpacity,
				);
			}

			touchStartY = 0;
			touchCurrentY = 0;
		});
	}

	open(sheetSelector) {
		if (bodyLockStatus) {
			let selector = sheetSelector;

			if (typeof sheetSelector === 'string') {
				selector = document.querySelector(
					`[${this.options.attributeMain}="${sheetSelector}"]`,
				);
			}

			if (selector) {
				const sheet = selector;

				// Перед открытием
				this.options.on.beforeOpen(sheet);

				if (this.isOpen) {
					this.close(this.currentSheet);
				}

				document.body.style.setProperty(
					'--sheet-overlay-opacity',
					this.options.overlayOpacity,
				);
				document.body.classList.add(this.options.classes.bodyOpen);
				sheet.classList.add(this.options.classes.sheetActive);

				if (this.options.bodyLock) bodyLock();

				this.previousSheet = this.currentSheet;
				this.currentSheet = sheet;
				this.isOpen = true;

				// После открытия
				this.options.on.afterOpen(sheet);
			}
		}
	}

	close(sheetSelector) {
		if (!this.isOpen || !bodyLockStatus) return;

		let selector = sheetSelector;

		if (typeof sheetSelector === 'string') {
			selector = document.querySelector(
				`[${this.options.attributeMain}="${sheetSelector}"]`,
			);
		}

		if (selector) {
			const sheet = selector;

			// Перед закрытием
			this.options.on.beforeClose(sheet);

			const container = sheet.querySelector('.sheet__container');
			if (container) {
				container.style.transform = '';
				container.style.transition = '';
			}

			document.body.style.removeProperty('--sheet-overlay-opacity');
			document.body.classList.remove(this.options.classes.bodyOpen);
			sheet.classList.remove(this.options.classes.sheetActive);

			if (this.options.bodyLock) bodyUnlock();

			this.currentSheet = null;
			this.isOpen = false;

			// После закрытия
			this.options.on.afterClose(sheet);
		}
	}
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
	if (document.querySelector('[data-fls-sheet]')) {
		window.flsSheet = new Sheet({});
	}
});
