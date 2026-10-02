import './category.scss';

import { initProductSlider } from '../../layout/slider/slider';

function observeCategoryList() {
	const categoryList = document.querySelector('.category__list');

	if (categoryList) {
		const observer = new MutationObserver((mutations) => {
			mutations.forEach((mutation) => {
				if (mutation.type === 'childList') {
					console.log('init slider mutation');
					initProductSlider();
				}
			});
		});

		observer.observe(categoryList, { childList: true });
	}
}

observeCategoryList();
