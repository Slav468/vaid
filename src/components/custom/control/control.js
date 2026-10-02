import './control.scss';
import { sliderControl } from '../../layout/slider/slider';

let isResetting = false;

// -----------------------------------------------------
// СОЗДАНИЕ СЛАЙДОВ ДЛЯ CONTROL
// -----------------------------------------------------
function setSliderSlide() {
	const filter = document.querySelector('[data-fls-filter] .filter__list');
	if (!filter) return;

	const filterChildren = filter.children;

	for (let child of filterChildren) {
		if (child.className === 'popup') continue;

		const childTitle = child.children[0].textContent;
		const childLink = child.dataset.parram;
		if (!childTitle || !childLink) return;

		const controlItem = `
        <div class="swiper-slide">
            <div class="control-item">
                <button type="button" class="control-button" data-fls-popup-link="filter-${childLink}">
                    <span class="control-button__text">${childTitle.split(',')[0]}</span>
                    <span class="control-button__icon control-button__icon_chevron">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </span>
                </button>

                <button type="button" class="control-button control-button_close">
                    <span class="control-button__icon control-button__icon_close">
                        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.87587 2.876C3.31549 2.43637 4.02826 2.43637 4.46788 2.876L17.204 15.6122C17.6437 16.0518 17.6437 16.7645 17.204 17.2042C16.7644 17.6438 16.0516 17.6438 15.612 17.2042L2.87586 4.46801C2.43624 4.02839 2.43624 3.31562 2.87587 2.876Z" fill="currentColor"/>
                            <path d="M2.79601 17.124C2.35639 16.6844 2.35639 15.9716 2.79601 15.532L15.5322 2.79587C15.9718 2.35625 16.6846 2.35625 17.1242 2.79587C17.5638 3.23549 17.5638 3.94826 17.1242 4.38789L4.38803 17.124C3.9484 17.5637 3.23563 17.5637 2.79601 17.124Z" fill="currentColor"/>
                        </svg>
                    </span>
                </button>
            </div>
        </div>`;

		const controls = document.querySelector(
			'[data-fls-control] .swiper-wrapper',
		);
		controls.insertAdjacentHTML('beforeend', controlItem);
	}
}

document.addEventListener('DOMContentLoaded', () => {
	setSliderSlide();

	// UPDATE SWIPER — после создания слайдов
	setTimeout(() => {
		sliderControl.forEach((slider) => {
			try {
				slider.update();
			} catch (e) {}
		});
	}, 0);
});

// -----------------------------------------------------
// УНИВЕРСАЛЬНЫЙ СБРОС ФИЛЬТРА
// -----------------------------------------------------
function resetFilterState(root) {
	isResetting = true;

	const inputs = root.querySelectorAll('input');

	// RADIO
	const radioGroups = new Map();
	inputs.forEach((input) => {
		if (input.type === 'radio') {
			const name = input.name;
			if (!radioGroups.has(name)) radioGroups.set(name, []);
			radioGroups.get(name).push(input);
		}
	});

	radioGroups.forEach((group) => {
		const first = group.find((radio) => !radio.disabled);
		group.forEach((radio) => (radio.checked = radio === first));
	});

	// CHECKBOX + TEXT
	inputs.forEach((input) => {
		if (input.type === 'checkbox') input.checked = false;
		else if (input.type !== 'radio') input.value = '';
	});

	// RANGE
	const slider = root.querySelector('[data-range-slider]');
	if (slider?.noUiSlider) {
		const min = slider.noUiSlider.options.range.min;
		const max = slider.noUiSlider.options.range.max;
		slider.noUiSlider.set([min, max]);
	}

	// defaultValue/defaultChecked
	inputs.forEach((input) => {
		if (input.type === 'radio' || input.type === 'checkbox') {
			input.defaultChecked = input.checked;
		} else {
			if (input.hasAttribute('data-fls-mincost')) {
				input.defaultValue = input.getAttribute('min');
			} else if (input.hasAttribute('data-fls-maxcost')) {
				input.defaultValue = input.getAttribute('max');
			} else {
				input.defaultValue = input.value;
			}
		}
	});

	isResetting = false;

	// UPDATE SWIPER — после reset
	sliderControl.forEach((slider) => {
		try {
			slider.update();
		} catch (e) {}
	});
}

// -----------------------------------------------------
// АКТИВАЦИЯ CONTROL-ITEM
// -----------------------------------------------------
function activateControlItemBySource(source) {
	if (isResetting) return;

	const popup = source.closest('[data-fls-popup]');
	if (popup) {
		const popupName = popup.dataset.flsPopup;
		const control = document.querySelector(
			`[data-fls-popup-link="${popupName}"]`,
		);
		const controlItem = control?.closest('.control-item');
		const activeSlide = controlItem?.closest('.swiper-slide');
		const currentSlider = activeSlide?.closest('.swiper-control');

		const slidesOfSlider = currentSlider?.querySelectorAll('.swiper-slide');
		let index = Array.from(slidesOfSlider).indexOf(activeSlide);

		if (controlItem) {
			controlItem.classList.add('active');
			controlItem.querySelector('.control-button')?.classList.add('active');
			controlItem
				.querySelector('.control-button_close')
				?.classList.add('active');

			//  UPDATE SWIPER — popup тоже меняет ширину
			sliderControl.forEach((slider) => {
				try {
					slider.update();
					slider.slideTo(index);
				} catch (e) {}
			});
		}
		return;
	}

	const asideField = source.closest('[data-parram]');

	if (asideField) {
		const parram = asideField.dataset.parram;
		const controlItem = document
			.querySelector(`[data-fls-popup-link="filter-${parram}"]`)
			?.closest('.control-item');

		if (controlItem) {
			controlItem.classList.add('active');
			controlItem.querySelector('.control-button')?.classList.add('active');
			controlItem
				.querySelector('.control-button_close')
				?.classList.add('active');

			//  UPDATE SWIPER — после добавления активности
			sliderControl.forEach((slider) => {
				try {
					slider.update();
					slider.slideTo(index);
				} catch (e) {}
			});
		}
	}
}

// -----------------------------------------------------
// ПРОВЕРКА ДЕФОЛТНОСТИ
// -----------------------------------------------------
function checkDefaultState(source) {
	const popup = source.closest('[data-fls-popup]');
	const aside = source.closest('[data-parram]');

	let fieldRoot = popup || aside;
	if (!fieldRoot) return;

	let controlItem = null;

	if (popup) {
		const popupName = popup.dataset.flsPopup;
		const control = document.querySelector(
			`[data-fls-popup-link="${popupName}"]`,
		);
		controlItem = control?.closest('.control-item') || control;
	} else {
		const parram = aside.dataset.parram;
		controlItem = document
			.querySelector(`[data-fls-popup-link="filter-${parram}"]`)
			?.closest('.control-item');
	}

	if (!controlItem) return;

	let isDefault = true;

	fieldRoot.querySelectorAll('input').forEach((input) => {
		if (
			input.hasAttribute('data-fls-mincost') ||
			input.hasAttribute('data-fls-maxcost')
		) {
			if (input.value !== input.defaultValue) isDefault = false;
			return;
		}

		if (input.type === 'radio' || input.type === 'checkbox') {
			if (input.checked !== input.defaultChecked) isDefault = false;
			return;
		}

		if (input.value !== input.defaultValue) isDefault = false;
	});

	if (isDefault) {
		controlItem.classList.remove('active');
		controlItem.querySelector('.control-button')?.classList.remove('active');
		controlItem
			.querySelector('.control-button_close')
			?.classList.remove('active');

		// UPDATE SWIPER — после снятия активности
		sliderControl.forEach((slider) => {
			try {
				slider.update();
			} catch (e) {}
		});
	}
}

// -----------------------------------------------------
// CONTROL SYNC
// -----------------------------------------------------
function initFilterControlSync() {
	const controls = document.querySelector('[data-fls-control]');
	if (!controls) return;

	controls.addEventListener('click', (e) => {
		const controlItem = e.target.closest('.control-item');
		if (!controlItem) return;

		const controlPopup = controlItem.querySelector('[data-fls-popup-link]');
		if (!controlPopup) return;

		const popupName = controlPopup.dataset.flsPopupLink;
		if (!popupName) return;

		const closeBtn = controlItem.querySelector('.control-button_close');
		if (!closeBtn) return;

		const popup = document.querySelector(`[data-fls-popup="${popupName}"]`);
		if (!popup) return;

		closeBtn.addEventListener('click', (e) => {
			controlItem.classList.remove('active');
			controlPopup.classList.remove('active');
			closeBtn.classList.remove('active');

			const mainBtn = controlItem.querySelector('.control-button');
			if (mainBtn) mainBtn.classList.remove('active');

			resetFilterState(popup);

			const parram = popupName.replace('filter-', '');
			const asideField = document.querySelector(`[data-parram="${parram}"]`);
			if (asideField) resetFilterState(asideField);

			sliderControl.forEach((slider) => slider.update());
		});
	});
}

document.addEventListener('DOMContentLoaded', initFilterControlSync);

// -----------------------------------------------------
// FILTER SYNC
// -----------------------------------------------------
function initFilterSync() {
	const lock = new Set();

	function syncGroup(key) {
		const inputs = [...document.querySelectorAll(`[data-sync="${key}"]`)];

		inputs.forEach((input) => {
			input.addEventListener('input', () => update(input, inputs, key));
			input.addEventListener('change', () => update(input, inputs, key));
		});
	}

	function update(source, group, key) {
		if (lock.has(key)) return;
		lock.add(key);

		group.forEach((target) => {
			if (target === source) return;

			switch (source.type) {
				case 'checkbox':
					target.checked = source.checked;
					break;
				case 'radio':
					target.checked = target.value === source.value;
					break;
				default:
					target.value = source.value;
			}

			target.dispatchEvent(new Event('input', { bubbles: true }));
			target.dispatchEvent(new Event('change', { bubbles: true }));
		});

		activateControlItemBySource(source);
		checkDefaultState(source);

		lock.delete(key);
	}

	function initAll() {
		const keys = new Set(
			[...document.querySelectorAll('[data-sync]')].map(
				(el) => el.dataset.sync,
			),
		);
		keys.forEach(syncGroup);
	}

	initAll();

	const observer = new MutationObserver(() => initAll());
	observer.observe(document.body, { childList: true, subtree: true });
}

document.addEventListener('DOMContentLoaded', initFilterSync);
