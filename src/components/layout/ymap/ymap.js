import './ymap.scss';

// const MAP_CONTAINER = document.getElementById('map');

// // Получаем API-ключ из data-атрибута контейнера карты
// const API_KEY = MAP_CONTAINER?.dataset?.flsYmapKey || '';

// const MAP_CONFIG = {
// 	location: {
// 		center: [37.588144, 55.733842], // Координаты центра карты
// 		easing: 'ease-in-out', // Animation easing function
// 		zoom: 13,
// 	},
// };

// const MARKER_CONFIG = {
// 	className: 'ymap-marker',
// 	transform: 'translate(-50%, -100%)',
// 	hoverScale: 1.1,
// 	transition: 'transform 0.2s ease',
// };

// const GEOCODER_CONFIG = {
// 	fallbackText: 'Адрес не найден',
// 	errorText: 'Ошибка получения адреса',
// };

// const FORM_CONFIG = {
// 	addressInput: '#checkout-form-address',
// 	searchDelay: 500,
// };

// let map = null;
// let marker = null;
// let currentAddress = null;
// let addressInputListener = null;

// /**
//  * Создаёт HTML-элемент маркера
//  */
// function createMarkerElement() {
// 	const markerElement = document.createElement('div');
// 	markerElement.className = MARKER_CONFIG.className;
// 	markerElement.innerHTML = `
// 		<div class="ymap-marker__wrapper">
// 			<svg class="ymap-marker__icon">
// 				<use xlink:href="__spritemap#sprite-location"></use>
// 			</svg>
// 			<div class="ymap-marker__shadow"></div>
// 		</div>
// 	`;
// 	markerElement.style.cssText = `
// 		transform: ${MARKER_CONFIG.transform};
// 		cursor: pointer;
// 		transition: ${MARKER_CONFIG.transition};
// 	`;
// 	return markerElement;
// }

// /**
//  * Обработка наведения на маркер
//  */
// function handleMarkerHover(element, isHovered) {
// 	if (isHovered) {
// 		element.style.transform = `${MARKER_CONFIG.transform} scale(${MARKER_CONFIG.hoverScale})`;
// 	} else {
// 		element.style.transform = MARKER_CONFIG.transform;
// 	}
// }

// /**
//  * Получение города из результата геокодирования
//  */
// function getCity(result) {
// 	return result?.[0]?.properties?.description || '';
// }

// /**
//  * Форматирование адреса из результата геокодирования
//  */
// function formatAddress(result) {
// 	const city = getCity(result);
// 	const name = result?.[0]?.properties?.name;

// 	if (city && name) {
// 		return `${city}, ${name}`;
// 	}

// 	return name || GEOCODER_CONFIG.fallbackText;
// }

// /**
//  * Парсинг адреса на составляющие
//  */
// function parseAddress(fullAddress) {
// 	const parts = fullAddress.split(',').map((p) => p.trim());

// 	const address = {
// 		full: fullAddress,
// 		city: parts[0] || '',
// 		street: parts[1] || '',
// 		building: parts[2] || '',
// 	};

// 	console.log('Разобранный адрес:', address);
// 	return address;
// }

// /**
//  * Обработка ошибок геокодирования
//  */
// function handleGeocodeError(error) {
// 	console.error('Ошибка геокодирования:', error);
// 	return GEOCODER_CONFIG.errorText;
// }

// /**
//  * Дебаунс для отложенного вызова
//  */
// function debounce(fn, delay) {
// 	let timeout;
// 	return (...args) => {
// 		clearTimeout(timeout);
// 		timeout = setTimeout(() => fn(...args), delay);
// 	};
// }

// /**
//  * Заполняет инпут адреса при клике на карту
//  */
// function fillFormFromAddress(address) {
// 	const input = document.querySelector(FORM_CONFIG.addressInput);
// 	if (input && address?.full) {
// 		const fullAddressWithCity = address.city
// 			? `${address.city}, ${address.street}, ${address.building}`
// 			: `${address.street}, ${address.building}`;

// 		input.value = fullAddressWithCity;
// 		input.dispatchEvent(new Event('input'));
// 	}
// }

// /**
//  * Ищет адрес по инпуту и ставит маркер
//  */
// async function searchAddressFromForm() {
// 	if (!map) return;

// 	const input = document.querySelector(FORM_CONFIG.addressInput);
// 	const query = input?.value?.trim();

// 	// Если инпут пустой — очищаем маркер
// 	if (!query) {
// 		if (marker) {
// 			map.removeChild(marker);
// 			marker = null;
// 		}
// 		return;
// 	}

// 	try {
// 		const result = await ymaps3.search({ text: query });
// 		const coords = result?.[0]?.geometry?.coordinates;

// 		if (coords) {
// 			setMarker(coords);
// 			if (map.setLocation) {
// 				map.setLocation({ center: coords, zoom: 16 });
// 			}
// 		} else {
// 			// Адрес не найден — очищаем маркер
// 			if (marker) {
// 				map.removeChild(marker);
// 				marker = null;
// 			}
// 		}
// 	} catch (error) {
// 		console.error('Ошибка поиска адреса:', error);
// 	}
// }

// function handleClick(object, event) {
// 	const coords = event.coordinates;
// 	if (!coords) return;

// 	setMarker(coords);
// 	getAddress(coords).then((address) => {
// 		if (address) {
// 			fillFormFromAddress(address);
// 		}
// 	});
// }

// async function getAddress(coords) {
// 	console.log('Координаты:', coords);

// 	try {
// 		const result = await ymaps3.search({
// 			text: coords,
// 		});

// 		const fullAddress = formatAddress(result);
// 		console.log('Адрес:', fullAddress);

// 		// Парсим адрес и сохраняем в переменную
// 		const parsed = parseAddress(fullAddress);
// 		parsed.city = getCity(result);
// 		currentAddress = parsed;

// 		return currentAddress;
// 	} catch (error) {
// 		handleGeocodeError(error);
// 		return null;
// 	}
// }

// function setMarker(coords) {
// 	if (!map) return;

// 	// Удаляем старый маркер
// 	if (marker) {
// 		map.removeChild(marker);
// 	}

// 	// Создаём HTML-элемент для маркера
// 	const markerElement = createMarkerElement();

// 	// Добавляем обработчики наведения
// 	markerElement.onmouseenter = () => handleMarkerHover(markerElement, true);
// 	markerElement.onmouseleave = () => handleMarkerHover(markerElement, false);

// 	// Создаём маркер
// 	const { YMapMarker } = ymaps3;

// 	marker = new YMapMarker(
// 		{
// 			coordinates: coords,
// 		},
// 		markerElement,
// 	);

// 	map.addChild(marker);
// }

// /**
//  * Динамически загружает скрипт Яндекс.Карт
//  */
// function loadYmapsScript(apiKey) {
// 	return new Promise((resolve, reject) => {
// 		// Проверяем, не загружен ли уже скрипт
// 		if (window.ymaps3) {
// 			resolve();
// 			return;
// 		}

// 		const script = document.createElement('script');
// 		script.src = `https://api-maps.yandex.ru/v3/?apikey=${apiKey}&lang=ru_RU`;
// 		script.async = true;
// 		script.onload = resolve;
// 		script.onerror = () =>
// 			reject(new Error('Не удалось загрузить Yandex Maps API'));
// 		document.head.appendChild(script);
// 	});
// }

// async function initMap() {
// 	// Если API-ключ не указан, пробуем инициализировать без него
// 	if (!API_KEY) {
// 		console.warn('API-ключ не указан. Карта может не работать.');
// 	}

// 	// Динамически загружаем скрипт, если он ещё не загружен
// 	if (typeof ymaps3 === 'undefined') {
// 		try {
// 			await loadYmapsScript(API_KEY);
// 		} catch (error) {
// 			console.error('Ошибка загрузки Yandex Maps API:', error);
// 			return;
// 		}
// 	}

// 	// Ждём готовности API
// 	await ymaps3.ready;

// 	// Проверка: существует ли контейнер
// 	if (!MAP_CONTAINER) {
// 		console.warn('Контейнер карты не найден');
// 		return;
// 	}

// 	try {
// 		await ymaps3.ready;

// 		const {
// 			YMap,
// 			YMapDefaultSchemeLayer,
// 			YMapDefaultFeaturesLayer,
// 			YMapListener,
// 		} = ymaps3;

// 		map = new YMap(MAP_CONTAINER, MAP_CONFIG);

// 		map.addChild(new YMapDefaultSchemeLayer());
// 		map.addChild(new YMapDefaultFeaturesLayer());

// 		// Принудительно сбрасываем инлайновые стили API
// 		MAP_CONTAINER.style.width = '';
// 		MAP_CONTAINER.style.height = '';

// 		const mapListener = new YMapListener({
// 			layer: 'any',
// 			onClick: handleClick,
// 		});

// 		map.addChild(mapListener);

// 		// Слушатель на инпут адреса (с удалением старого)
// 		const addressInput = document.querySelector(FORM_CONFIG.addressInput);
// 		if (addressInput) {
// 			// Удаляем старый слушатель если есть
// 			if (addressInputListener) {
// 				addressInput.removeEventListener('input', addressInputListener);
// 			}

// 			addressInputListener = debounce(
// 				searchAddressFromForm,
// 				FORM_CONFIG.searchDelay,
// 			);
// 			addressInput.addEventListener('input', addressInputListener);
// 		}
// 	} catch (error) {
// 		console.error('Ошибка инициализации карты:', error);
// 	}
// }

// window.addEventListener('load', initMap);
