import './quantity.scss';

export function formQuantity() {
	document.addEventListener('click', quantityActions);
	document.addEventListener('input', quantityActions);

	function quantityActions(e) {
		const type = e.type;
		const targetElement = e.target;

		// Клик по + или -
		if (type === 'click') {
			const isPlus = targetElement.closest('[data-fls-quantity-plus]');
			const isMinus = targetElement.closest('[data-fls-quantity-minus]');

			if (isPlus || isMinus) {
				const wrapper = targetElement.closest('[data-fls-quantity]');
				const valueElement = wrapper.querySelector('[data-fls-quantity-value]');
				let value = parseInt(valueElement.value);

				// Увеличение
				if (isPlus) {
					value++;
					if (
						+valueElement.dataset.flsQuantityMax &&
						value > +valueElement.dataset.flsQuantityMax
					) {
						value = +valueElement.dataset.flsQuantityMax;
					}
				}

				// Уменьшение
				if (isMinus) {
					value--;
					if (+valueElement.dataset.flsQuantityMin) {
						if (value < +valueElement.dataset.flsQuantityMin) {
							value = +valueElement.dataset.flsQuantityMin;
						}
					} else if (value < 1) {
						value = 1;
					}
				}

				valueElement.value = value;
				updateMinusState(wrapper, value);
			}
		}

		// Ручной ввод
		if (type === 'input') {
			if (targetElement.closest('[data-fls-quantity-value]')) {
				const valueElement = targetElement.closest('[data-fls-quantity-value]');
				let value = parseInt(valueElement.value);

				if (isNaN(value) || value < 1) value = 1;
				valueElement.value = value;

				const wrapper = valueElement.closest('[data-fls-quantity]');
				updateMinusState(wrapper, value);
			}
		}
	}

	// Плавная блокировка кнопки "-"
	function updateMinusState(wrapper, value) {
		const minusBtn = wrapper.querySelector('[data-fls-quantity-minus]');
		const min = wrapper.querySelector('[data-fls-quantity-value]').dataset
			.flsQuantityMin
			? +wrapper.querySelector('[data-fls-quantity-value]').dataset
					.flsQuantityMin
			: 1;

		if (value <= min) {
			minusBtn.classList.add('disabled');
		} else {
			minusBtn.classList.remove('disabled');
		}
	}

	// Инициализация при загрузке
	document.querySelectorAll('[data-fls-quantity]').forEach((wrapper) => {
		const input = wrapper.querySelector('[data-fls-quantity-value]');
		updateMinusState(wrapper, parseInt(input.value));
	});
}

document.querySelector('[data-fls-quantity]') &&
	window.addEventListener('load', formQuantity);
