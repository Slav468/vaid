import noUiSlider from 'nouislider';
import wNumb from 'wnumb';

import './range.scss';

function createSlider(element) {
	const slider = element.querySelector('[data-range-slider]');

	if (slider.noUiSlider) return;

	const minValueInput = element.querySelector('[data-fls-mincost]');
	const maxValueInput = element.querySelector('[data-fls-maxcost]');

	const minValue = Number(
		minValueInput.value || minValueInput.getAttribute('min'),
	);
	const maxValue = Number(
		maxValueInput.value || maxValueInput.getAttribute('max'),
	);
	const pageMaxValue = Number(maxValueInput.getAttribute('data-max-value'));

	// Устанавливаем начальные значения в инпуты
	minValueInput.value = minValue;
	maxValueInput.value = maxValue;

	noUiSlider.create(slider, {
		start: [minValue, maxValue],
		behaviour: 'tap',
		connect: true,
		tooltips: false,
		format: wNumb({ decimals: 0 }),
		range: { min: minValue, max: pageMaxValue },
	});

	const inputs = element.querySelectorAll(
		'[data-fls-mincost], [data-fls-maxcost]',
	);

	let isSyncing = false;

	// input → slider
	inputs.forEach((input) => {
		input.addEventListener('change', () => {
			if (isSyncing) return;
			const handle = inputs.indexOf(input);
			slider.noUiSlider.setHandle(handle, input.value);
		});
	});

	// slider → input (+ синхронизация popup ↔ aside)
	slider.noUiSlider.on('change', (values, handle) => {
		isSyncing = true;

		const value = values[handle];
		inputs[handle].value = value;

		if (inputs[handle].dataset.sync) {
			document
				.querySelectorAll(`[data-sync="${inputs[handle].dataset.sync}"]`)
				.forEach((el) => el.value !== value && (el.value = value));
		}

		// Генерируем события для текущего инпута
		inputs[handle].dispatchEvent(new Event('input', { bubbles: true }));
		inputs[handle].dispatchEvent(new Event('change', { bubbles: true }));

		isSyncing = false;
	});
}

function initAllRanges() {
	const ranges = document.querySelectorAll('[data-fls-range]');
	ranges.forEach((range) => {
		createSlider(range);
	});
}

// Инициализация при загрузке
window.addEventListener('load', initAllRanges);

// Автоинициализация для попапов / ajax
const observer = new MutationObserver(initAllRanges);
observer.observe(document.body, { childList: true, subtree: true });
