import './popup.scss';

import {
	isMobile,
	bodyLockStatus,
	bodyLock,
	bodyUnlock,
	FLS,
} from '@js/common/functions.js';

// Класс Popup
class Popup {
	constructor(options) {
		let config = {
			logging: true,
			init: true,
			attributeOpenButton: 'data-fls-popup-link',
			attributeCloseButton: 'data-fls-popup-close',
			fixElementSelector: '[data-fls-lp]',
			attributeMain: 'data-fls-popup',
			youtubeAttribute: 'data-fls-popup-youtube',
			youtubePlaceAttribute: 'data-fls-popup-youtube-place',
			setAutoplayYoutube: true,
			classes: {
				popup: 'popup',
				popupContent: 'data-fls-popup-body',
				popupActive: 'data-fls-popup-active',
				bodyActive: 'data-fls-popup-open',
			},
			focusCatch: true,
			closeEsc: true,
			bodyLock: true,
			hashSettings: {
				location: false,
				goHash: false,
			},
			on: {
				beforeOpen: function () {},
				afterOpen: function () {},
				beforeClose: function () {},
				afterClose: function () {},
			},
		};

		this.youTubeCode;
		this.isOpen = false;

		this.targetOpen = { selector: false, element: false };
		this.previousOpen = { selector: false, element: false };
		this.lastClosed = { selector: false, element: false };

		this._dataValue = false;
		this.hash = false;
		this._reopen = false;
		this._selectorOpen = false;

		this.lastFocusEl = false;
		this._focusEl = [
			'a[href]',
			'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
			'button:not([disabled]):not([aria-hidden])',
			'select:not([disabled]):not([aria-hidden])',
			'textarea:not([disabled]):not([aria-hidden])',
			'area[href]',
			'iframe',
			'object',
			'embed',
			'[contenteditable]',
			'[tabindex]:not([tabindex^="-"])',
		];

		this.options = {
			...config,
			...options,
			classes: { ...config.classes, ...options?.classes },
			hashSettings: { ...config.hashSettings, ...options?.hashSettings },
			on: { ...config.on, ...options?.on },
		};

		this.bodyLock = false;
		this.isTouch = isMobile.any();

		this.options.init ? this.initPopups() : null;
	}

	initPopups() {
		FLS(`_FLS_POPUP_START`);
		this.buildPopup();
		this.eventsPopup();
	}

	buildPopup() {}

	eventsPopup() {
		document.addEventListener(
			'click',
			function (e) {
				const buttonOpen = e.target.closest(
					`[${this.options.attributeOpenButton}]`,
				);
				if (buttonOpen) {
					e.preventDefault();
					this._dataValue =
						buttonOpen.getAttribute(this.options.attributeOpenButton) ||
						'error';
					this.youTubeCode =
						buttonOpen.getAttribute(this.options.youtubeAttribute) || null;

					if (this._dataValue !== 'error') {
						if (!this.isOpen) this.lastFocusEl = buttonOpen;
						this.targetOpen.selector = `${this._dataValue}`;
						this._selectorOpen = true;
						this.open();
						return;
					}
					FLS(`_FLS_POPUP_NOATTR`);
					return;
				}

				const buttonClose = e.target.closest(
					`[${this.options.attributeCloseButton}]`,
				);
				if (
					buttonClose ||
					(!e.target.closest(`[${this.options.classes.popupContent}]`) &&
						this.isOpen)
				) {
					if (e.target.closest('a[href]')) return;
					if (e.target.closest('input')) return;
					e.preventDefault();
					this.close();
					return;
				}
			}.bind(this),
		);

		document.addEventListener(
			'keydown',
			function (e) {
				if (
					this.options.closeEsc &&
					e.which == 27 &&
					e.code === 'Escape' &&
					this.isOpen
				) {
					e.preventDefault();
					this.close();
					return;
				}
				if (this.options.focusCatch && e.which == 9 && this.isOpen) {
					this._focusCatch(e);
					return;
				}
			}.bind(this),
		);

		if (this.options.hashSettings.goHash) {
			window.addEventListener(
				'hashchange',
				function () {
					if (window.location.hash) {
						this._openToHash();
					} else {
						this.close(this.targetOpen.selector);
					}
				}.bind(this),
			);

			if (window.location.hash) {
				this._openToHash();
			}
		}
	}

	open(selectorValue) {
		if (!bodyLockStatus) return;

		this.bodyLock =
			document.documentElement.hasAttribute('data-fls-scrolllock') &&
			!this.isOpen;

		if (selectorValue && typeof selectorValue === 'string') {
			this.targetOpen.selector = selectorValue;
			this._selectorOpen = true;
		}

		if (this.isOpen) {
			this._reopen = true;
			this.close();
		}

		if (!this._selectorOpen)
			this.targetOpen.selector = this.lastClosed.selector;

		if (!this._reopen) this.previousActiveElement = document.activeElement;

		this.targetOpen.element = document.querySelector(
			`[${this.options.attributeMain}=${this.targetOpen.selector}]`,
		);

		if (!this.targetOpen.element) {
			FLS(`_FLS_POPUP_NOPOPUP`);
			return;
		}

		const codeVideo =
			this.youTubeCode ||
			this.targetOpen.element.getAttribute(this.options.youtubeAttribute);
		if (codeVideo) {
			const urlVideo = `https://www.youtube.com/embed/${codeVideo}?rel=0&showinfo=0&autoplay=1`;
			const iframe = document.createElement('iframe');
			iframe.setAttribute('allowfullscreen', '');
			iframe.setAttribute('allow', 'autoplay; encrypted-media');
			iframe.setAttribute('src', urlVideo);

			if (
				!this.targetOpen.element.querySelector(
					`[${this.options.youtubePlaceAttribute}]`,
				)
			) {
				this.targetOpen.element
					.querySelector('[data-fls-popup-content]')
					.setAttribute(`${this.options.youtubePlaceAttribute}`, '');
			}

			this.targetOpen.element
				.querySelector(`[${this.options.youtubePlaceAttribute}]`)
				.appendChild(iframe);
		}

		if (this.options.hashSettings.location) {
			this._getHash();
			this._setHash();
		}

		this.options.on.beforeOpen(this);

		document.dispatchEvent(
			new CustomEvent('beforePopupOpen', { detail: { popup: this } }),
		);

		this.targetOpen.element.setAttribute(this.options.classes.popupActive, '');
		document.documentElement.setAttribute(this.options.classes.bodyActive, '');

		if (!this._reopen) {
			!this.bodyLock ? bodyLock() : null;
		} else this._reopen = false;

		this.targetOpen.element.setAttribute('aria-hidden', 'false');

		this.previousOpen.selector = this.targetOpen.selector;
		this.previousOpen.element = this.targetOpen.element;

		this._selectorOpen = false;
		this.isOpen = true;

		// === SHEET MODE ===
		if (this.isTouch) {
			this._enableSheetMode(this.targetOpen.element);
		}

		setTimeout(() => this._focusTrap(), 50);

		this.options.on.afterOpen(this);

		document.dispatchEvent(
			new CustomEvent('afterPopupOpen', { detail: { popup: this } }),
		);

		FLS(`_FLS_POPUP_OPEN`, this.targetOpen.selector);
	}

	close(selectorValue) {
		if (selectorValue && typeof selectorValue === 'string') {
			this.previousOpen.selector = selectorValue;
		}

		if (!this.isOpen || !bodyLockStatus) return;

		this.options.on.beforeClose(this);

		document.dispatchEvent(
			new CustomEvent('beforePopupClose', { detail: { popup: this } }),
		);

		if (
			this.targetOpen.element.querySelector(
				`[${this.options.youtubePlaceAttribute}]`,
			)
		) {
			setTimeout(() => {
				this.targetOpen.element.querySelector(
					`[${this.options.youtubePlaceAttribute}]`,
				).innerHTML = '';
			}, 500);
		}

		this.previousOpen.element.removeAttribute(this.options.classes.popupActive);

		// === отключение sheet ===
		if (this.isTouch) {
			this._disableSheetMode(this.previousOpen.element);
		}

		this.previousOpen.element.setAttribute('aria-hidden', 'true');

		if (!this._reopen) {
			document.documentElement.removeAttribute(this.options.classes.bodyActive);
			!this.bodyLock ? bodyUnlock() : null;
			this.isOpen = false;
		}

		this._removeHash();

		if (this._selectorOpen) {
			this.lastClosed.selector = this.previousOpen.selector;
			this.lastClosed.element = this.previousOpen.element;
		}

		this.options.on.afterClose(this);

		document.dispatchEvent(
			new CustomEvent('afterPopupClose', { detail: { popup: this } }),
		);

		setTimeout(() => this._focusTrap(), 50);

		FLS(`_FLS_POPUP_CLOSE`, this.previousOpen.selector);
	}

	_getHash() {
		if (this.options.hashSettings.location) {
			this.hash = `#${this.targetOpen.selector}`;
		}
	}

	_openToHash() {
		let classInHash = window.location.hash.replace('#', '');

		const openButton = document.querySelector(
			`[${this.options.attributeOpenButton}="${classInHash}"]`,
		);
		if (openButton) {
			this.youTubeCode =
				openButton.getAttribute(this.options.youtubeAttribute) || null;
		}
		if (classInHash) this.open(classInHash);
	}

	_setHash() {
		history.pushState('', '', this.hash);
	}

	_removeHash() {
		history.pushState('', '', window.location.href.split('#')[0]);
	}

	_focusCatch(e) {
		const focusable = this.targetOpen.element.querySelectorAll(this._focusEl);
		const focusArray = Array.prototype.slice.call(focusable);
		const focusedIndex = focusArray.indexOf(document.activeElement);

		if (e.shiftKey && focusedIndex === 0) {
			focusArray[focusArray.length - 1].focus();
			e.preventDefault();
		}
		if (!e.shiftKey && focusedIndex === focusArray.length - 1) {
			focusArray[0].focus();
			e.preventDefault();
		}
	}

	_focusTrap() {
		const focusable = this.previousOpen.element.querySelectorAll(this._focusEl);
		if (!this.isOpen && this.lastFocusEl) {
			this.lastFocusEl.focus();
		} else {
			focusable[0]?.focus();
		}
	}

	// ---------------------- SHEET MODE -----------------------

	_enableSheetMode(popupEl) {
		popupEl.classList.add('popup--sheet');

		const body = popupEl.querySelector('[data-fls-popup-body]');

		// === drag внутри тела ===
		if (!popupEl.querySelector('.popup__drag')) {
			const drag = document.createElement('div');
			const dragBody = document.createElement('div');
			drag.className = 'popup__drag';
			dragBody.className = 'popup__drag-body';
			drag.append(dragBody);
			body.prepend(drag);
		}

		const dragZone = popupEl.querySelector('.popup__drag');

		let startY = 0;
		let currentY = 0;
		let isDragging = false;

		const startDrag = (e) => {
			isDragging = true;
			startY = e.touches[0].clientY;
			body.style.transition = 'none';
		};

		const moveDrag = (e) => {
			if (!isDragging) return;

			currentY = e.touches[0].clientY - startY;

			if (currentY > 0) {
				body.style.transform = `translateY(${currentY}px)`;
			}
		};

		const endDrag = () => {
			if (!isDragging) return;
			isDragging = false;

			body.style.transition = '';

			if (currentY > 40) {
				this.close();
			} else {
				body.style.transform = '';
			}

			currentY = 0;
		};

		// === ДРАГ ТОЛЬКО НА popup__drag ===
		dragZone.addEventListener('touchstart', startDrag);
		dragZone.addEventListener('touchmove', moveDrag);
		dragZone.addEventListener('touchend', endDrag);

		popupEl._sheetListeners = { startDrag, moveDrag, endDrag };
	}

	_disableSheetMode(popupEl) {
		popupEl.classList.remove('popup--sheet');

		const body = popupEl.querySelector('[data-fls-popup-body]');
		const drag = popupEl.querySelector('.popup__drag');

		if (drag) drag.remove();

		const L = popupEl._sheetListeners;
		if (!L) return;

		body.removeEventListener('touchstart', L.startDrag);
		body.removeEventListener('touchmove', L.moveDrag);
		body.removeEventListener('touchend', L.endDrag);

		body.style.transform = '';
	}
}

document.querySelector('[data-fls-popup]')
	? window.addEventListener('load', () => (window.flsPopup = new Popup({})))
	: null;

const COOKIE_ACCEPTED = 'cookie-accepted';

/**
 * Проверка согласия
 */
function isCookieAccepted() {
	return localStorage.getItem(COOKIE_ACCEPTED) === 'true';
}

/**
 * Принятие cookies
 */
function acceptCookie() {
	localStorage.setItem(COOKIE_ACCEPTED, 'true');
	window.flsPopup.close('cookies');
}

/**
 * Инициализация cookie popup
 */
export function initCookiePopup() {
	// Если уже принято — ничего не делаем
	if (isCookieAccepted()) return;

	// Показать popup через 3 секунды
	setTimeout(() => {
		window.flsPopup.open('cookies');
	}, 3000);

	// Кнопка "Принять"
	const acceptBtn = document.querySelector(
		'[data-fls-popup="cookies"] .popup__button',
	);

	if (acceptBtn) {
		acceptBtn.addEventListener('click', acceptCookie);
	}
}

// Запуск после инициализации Popup.js
document.addEventListener('DOMContentLoaded', () => {
	initCookiePopup();
});
