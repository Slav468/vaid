import './checkbox.scss';

const disabledCheckboxes = document.querySelectorAll(
	'[data-fls-checkbox-disabled]',
);

disabledCheckboxes.forEach((checkbox) => {
	const form = checkbox.closest('form');
	const submitButton = form?.querySelector('button[type="submit"]');

	if (!form || !submitButton) {
		console.warn('Checkbox: форма или кнопка отправки не найдена');
		return;
	}

	// Инициализация состояния кнопки при загрузке
	submitButton.disabled = !checkbox.checked;

	checkbox.addEventListener('change', (e) => {
		e.preventDefault();
		submitButton.disabled = !checkbox.checked;
	});
});
