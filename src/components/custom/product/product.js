import './product.scss';

document.addEventListener('click', (e) => {
	const target = e.target;

	const productGeneral = target.closest('.product');
	const buyButton = target.closest('.button_buy');
	if (!productGeneral || !buyButton) return;

	const thumbSlider = productGeneral.querySelector('[thumbsslider]');
	const activeSlideSrc = thumbSlider.querySelector(
		'.swiper-slide-active img',
	).src;

	const orderPopup = document.querySelector('[data-fls-popup="order"]');
	if (!orderPopup) throw new Error('Попап для заказа не нашелся');

	const popupImg = orderPopup.querySelector('.product-slider img');
	popupImg.src = activeSlideSrc;
});
