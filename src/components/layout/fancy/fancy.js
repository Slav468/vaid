import { Fancybox } from '@fancyapps/ui';
import './fancybox.css';
import './fancy.scss';

if (document.querySelector('[data-fancybox="gallery"]')) {
	Fancybox.bind('[data-fancybox="gallery"]', {
		// Your custom options for a specific gallery
	});
}

