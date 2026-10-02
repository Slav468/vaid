import './scroll.scss';

const scrollTop = document.querySelector('[data-fls-scroll]');

if (scrollTop) {
	const circleProgress = scrollTop.querySelector(
		'.scroll-top__circle_progress',
	);
	const radius = 26;
	const circumference = 2 * Math.PI * radius;

	circleProgress.style.strokeDasharray = `${circumference}`;
	circleProgress.style.strokeDashoffset = circumference;

	let lastScrollY = window.scrollY;
	const showOffset = scrollTop.dataset.flsScroll;

	function updateProgressPage() {
		const scrollY = window.scrollY;
		const docHeight =
			document.documentElement.scrollHeight - window.innerHeight;
		const scrollPercent = scrollY / docHeight;

		const offset = circumference - scrollPercent * circumference;
		circleProgress.style.strokeDashoffset = offset;

		if (scrollY > showOffset) {
			scrollTop.classList.remove('hidden');
			scrollTop.classList.add('visible');
		} else {
			scrollTop.classList.remove('visible');
			scrollTop.classList.add('hidden');
		}

		lastScrollY = scrollY;
	}

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	}

	window.addEventListener('scroll', updateProgressPage, { passive: true });
	scrollTop.addEventListener('click', scrollToTop);

	updateProgressPage();
}
