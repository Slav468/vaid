import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, Thumbs } from 'swiper/modules';
import { throttle } from '@js/common/functions';

// Стили Swiper
// Подключение базовых стилей
import './slider.scss';
// Полный набор стилей из node_modules
// import 'swiper/css/bundle';

const sliderBanner = [];
const sliderProduct = [];
const sliderPopular = [];
const sliderFancy = [];
const sliderCart = [];
const sliderChapter = [];
export const sliderControl = [];

export function initBannerSlider() {
	if (document.querySelector('.swiper-banner')) {
		const sliders = document.querySelectorAll('.swiper-banner');

		sliders.forEach((slider) => {
			const sliderParent = slider.closest('[data-slider-parent]');
			const sliderTimer = slider.closest('[data-slider-timer]');

			let navigation = {};
			if (sliderParent) {
				navigation = {
					prevEl: sliderParent.querySelector('.swiper-button-prev'),
					nextEl: sliderParent.querySelector('.swiper-button-next'),
				};
			} else {
				navigation = {
					prevEl: slider.querySelector('.swiper-button-prev'),
					nextEl: slider.querySelector('.swiper-button-next'),
				};
			}

			const swiper = new Swiper(slider, {
				modules: [Navigation, Pagination, Autoplay],
				speed: 500,
				slidesPerView: 1,
				spaceBetween: 20,
				navigation: {
					...navigation,
				},
				pagination: {
					el: slider.querySelector('.swiper-pagination'),
					clickable: true,
				},
				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			sliderBanner.push(swiper);
		});
	}
}

export function initProductSlider() {
	if (document.querySelector('.swiper-product')) {
		const sliders = document.querySelectorAll('.swiper-product');

		sliders.forEach((slider) => {
			const sliderTimer = slider.closest('[data-slider-timer]');
			const cardSlider = slider.closest('.card-slider');
			const navContainer = cardSlider?.querySelector('[data-card-slider-nav]');
			const hasTouch = document.documentElement.hasAttribute('data-fls-touch');

			const swiper = new Swiper(slider, {
				modules: [Navigation, Pagination, Autoplay],
				speed: 500,
				slidesPerView: 1,
				spaceBetween: 16,
				threshold: 5,
				navigation: {
					prevEl: slider.querySelector('.swiper-button-prev'),
					nextEl: slider.querySelector('.swiper-button-next'),
				},
				pagination: {
					el: slider.querySelector('.swiper-pagination'),
					clickable: true,
				},
				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			// Навигация по секторам при ховере (только для non-touch устройств)
			if (navContainer && !hasTouch) {
				const slidesCount = slider.querySelectorAll('.swiper-slide').length;

				// Создаем сектора динамически по количеству слайдов
				navContainer.innerHTML = '';
				for (let i = 0; i < slidesCount; i++) {
					const sector = document.createElement('div');
					sector.className = 'card-slider__sector';
					sector.dataset.cardSector = i;
					navContainer.appendChild(sector);
				}

				const sectors = navContainer.querySelectorAll('[data-card-sector]');

				sectors.forEach((sector) => {
					sector.addEventListener('mouseenter', () => {
						const slideIndex = parseInt(sector.dataset.cardSector, 10);
						swiper.slideTo(slideIndex, 500);
					});
				});
			}

			sliderProduct.push(swiper);
		});
	}
}

export function initPopularSlider() {
	if (document.querySelector('.swiper-popular')) {
		const sliders = document.querySelectorAll('.swiper-popular');

		sliders.forEach((slider) => {
			const sliderParent = slider.closest('[data-slider-parent]');
			const sliderTimer = slider.closest('[data-slider-timer]');

			let navigation = {};
			if (sliderParent) {
				navigation = {
					prevEl: sliderParent.querySelector('.swiper-button-prev'),
					nextEl: sliderParent.querySelector('.swiper-button-next'),
				};
			} else {
				navigation = {
					prevEl: slider.querySelector('.swiper-button-prev'),
					nextEl: slider.querySelector('.swiper-button-next'),
				};
			}

			const swiper = new Swiper(slider, {
				modules: [Navigation, Autoplay],
				speed: 500,
				threshold: 20,
				slidesPerView: 'auto',
				spaceBetween: 16,
				freeMode: true,

				navigation: {
					...navigation,
				},

				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			sliderPopular.push(swiper);
		});
	}
}

export function initFancySlider() {
	if (document.querySelector('.swiper-fancy')) {
		const sliders = document.querySelectorAll('.swiper-fancy');

		sliders.forEach((slider) => {
			const sliderTimer = slider.closest('[data-slider-timer]');

			const swiper = new Swiper(slider, {
				modules: [],
				speed: 500,
				slidesPerView: 'auto',
				spaceBetween: 16,
				threshold: 5,
				freeMode: true,

				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			sliderFancy.push(swiper);
		});
	}
}

export function initCartSliders() {
	const sliderSwiperCarts = document.querySelectorAll('.swiper-cart');
	const sliderSwiperCartThumbnails = document.querySelectorAll(
		'.swiper-cart-thumbnail',
	);

	// Проверяем, что есть хотя бы одна пара слайдеров
	if (
		sliderSwiperCarts.length === 0 ||
		sliderSwiperCartThumbnails.length === 0
	) {
		return;
	}

	// Инициализируем пары слайдеров по индексу
	sliderSwiperCarts.forEach((sliderSwiperCart, index) => {
		const swiperCart = new Swiper(sliderSwiperCart, {
			modules: [Thumbs, Navigation, Pagination],
			spaceBetween: 10,
			slidesPerView: 'auto',
			watchSlidesProgress: true,
			direction: 'vertical',
		});
		sliderCart.push(swiperCart);

		// Инициализируем thumbnail только если он существует для этой пары
		if (sliderSwiperCartThumbnails[index]) {
			const swiperThumbs = new Swiper(sliderSwiperCartThumbnails[index], {
				modules: [Thumbs, Navigation, Pagination],
				speed: 500,
				slidesPerView: 'auto',
				spaceBetween: 16,
				pagination: {
					el: sliderSwiperCartThumbnails[index].querySelector(
						'.swiper-pagination',
					),
					clickable: true,
					type: 'bullets',
				},
				thumbs: {
					swiper: swiperCart,
				},
			});

			sliderCart.push(swiperThumbs);
		}
	});
}

export function initReviewsSlider() {
	if (document.querySelector('.swiper-review')) {
		const sliders = document.querySelectorAll('.swiper-review');

		sliders.forEach((slider) => {
			const sliderTimer = slider.closest('[data-slider-timer]');

			const swiper = new Swiper(slider, {
				modules: [Navigation],
				speed: 500,
				slidesPerView: 'auto',
				spaceBetween: 24,

				navigation: {
					prevEl: slider.querySelector('.swiper-button-prev'),
					nextEl: slider.querySelector('.swiper-button-next'),
				},

				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			sliderFancy.push(swiper);
		});
	}
}

export function initControlSlider() {
	if (document.querySelector('.swiper-control')) {
		const sliders = document.querySelectorAll('.swiper-control');

		sliders.forEach((slider) => {
			const sliderTimer = slider.closest('[data-slider-timer]');

			const swiper = new Swiper(slider, {
				modules: [],
				speed: 500,
				slidesPerView: 'auto',
				spaceBetween: 8,

				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			sliderControl.push(swiper);
		});
	}
}

export function initChaptersSlider() {
	if (document.querySelector('.chapter-swiper')) {
		const sliders = document.querySelectorAll('.chapter-swiper');

		sliders.forEach((slider) => {
			const sliderParent = slider.closest('[data-slider-parent]');
			const sliderTimer = slider.closest('[data-slider-timer]');
			const expandLink = sliderParent?.querySelector(
				'[data-chapter-expand-toggle]',
			);

			let navigation = {};
			if (sliderParent) {
				navigation = {
					prevEl: sliderParent.querySelector('.swiper-button-prev'),
					nextEl: sliderParent.querySelector('.swiper-button-next'),
				};
			} else {
				navigation = {
					prevEl: slider.querySelector('.swiper-button-prev'),
					nextEl: slider.querySelector('.swiper-button-next'),
				};
			}

			const swiper = new Swiper(slider, {
				modules: [Navigation],
				speed: 500,
				slidesPerView: 'auto',
				spaceBetween: 24,

				navigation: {
					...navigation,
				},

				on: {
					autoplayTimeLeft(swiper, timeLeft, percentage) {
						let widthPrc = `${(percentage * 100).toFixed()}%`;
						sliderTimer.style.setProperty('--progress', widthPrc);
					},
				},
			});

			// Переключение в режим "Все подборки"
			if (expandLink && slider.hasAttribute('data-chapter-expand')) {
				let isExpanded = false;
				const chapterSlider = slider.closest('.chapter-slider');
				const chapterBody = slider.closest('.chapter-body');

				expandLink.addEventListener('click', (e) => {
					e.preventDefault();
					isExpanded = !isExpanded;

					if (isExpanded) {
						// Разворачиваем слайдер в обычный блок
						swiper.destroy(true, true);
						// Явно удаляем классы Swiper
						slider.classList.remove(
							'swiper-initialized',
							'swiper-backface-hidden',
							'swiper-horizontal',
						);
						slider.classList.add('chapter-swiper--expanded');
						chapterSlider?.classList.add('chapter-slider--expanded');
						chapterBody?.classList.add('chapter-body--expanded');
						expandLink.textContent = 'Свернуть';
					} else {
						// Сворачиваем обратно в слайдер
						slider.classList.remove('chapter-swiper--expanded');
						chapterSlider?.classList.remove('chapter-slider--expanded');
						chapterBody?.classList.remove('chapter-body--expanded');

						// Пересоздаём слайдер
						const newSwiper = new Swiper(slider, {
							modules: [Navigation],
							speed: 500,
							slidesPerView: 'auto',
							spaceBetween: 24,
							navigation: {
								prevEl: sliderParent.querySelector('.swiper-button-prev'),
								nextEl: sliderParent.querySelector('.swiper-button-next'),
							},
						});

						// Обновляем ссылку в массиве
						const index = sliderChapter.indexOf(swiper);
						if (index !== -1) {
							sliderChapter[index] = newSwiper;
						}

						expandLink.textContent = 'Все подборки';
					}
				});
			}

			sliderChapter.push(swiper);
		});
	}
}

// Уничтожение слайдеров из массива
export function slidersDestroy(array) {
	array.forEach((slider) => {
		slider.destroy(true, true);
	});
	array = [];
}

// Инициализация слайдеров при загрузке по наличию атрибута
if (document.querySelector('[data-fls-slider]')) {
	// Throttling sliders
	// const throttleThreeSliders = throttle(initThreeSliders, 400);

	// Init sliders on load
	window.addEventListener('load', (e) => {
		initBannerSlider();
		initProductSlider();
		initPopularSlider();
		initFancySlider();
		initCartSliders();
		initReviewsSlider();
		initChaptersSlider();
		initControlSlider();
	});

	window.initPopupSlider = function () {
		initCartSliders();
	};
}
