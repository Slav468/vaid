import './upload.scss';

let filesStore = [];

function initUploadComponent() {
	const block = document.querySelector('[data-fls-upload]');
	if (!block) return;

	const input = block.querySelector('#upload-input');
	const previewContainer = block.querySelector('#upload-preview');

	if (!input || !previewContainer) return;

	bindUploadHandler(input, (files) =>
		handleFilesUpload(files, previewContainer, block, input),
	);
}

function bindUploadHandler(input, callback) {
	input.addEventListener('change', () => {
		const files = Array.from(input.files || []);
		if (files.length) callback(files);
	});
}

function handleFilesUpload(files, previewContainer, block, input) {
	files.forEach((file) => {
		filesStore.push(file);

		const url = createPreviewURL(file);
		const item = createPreviewItem(url, file, input);
		previewContainer.appendChild(item);
	});

	updateInputFiles(input);
	markAsFilled(block);
}

function createPreviewURL(file) {
	return URL.createObjectURL(file);
}

function createPreviewItem(url, file, input) {
	const wrapper = document.createElement('div');
	wrapper.className = 'upload-preview__item';

	const img = document.createElement('img');
	img.src = url;

	const removeBtn = document.createElement('button');
	removeBtn.className = 'upload-preview__remove';
	removeBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.87587 2.876C3.31549 2.43637 4.02826 2.43637 4.46788 2.876L17.204 15.6122C17.6437 16.0518 17.6437 16.7645 17.204 17.2042C16.7644 17.6438 16.0516 17.6438 15.612 17.2042L2.87586 4.46801C2.43624 4.02839 2.43624 3.31562 2.87587 2.876Z" fill="currentColor"/><path d="M2.79601 17.124C2.35639 16.6844 2.35639 15.9716 2.79601 15.532L15.5322 2.79587C15.9718 2.35625 16.6846 2.35625 17.1242 2.79587C17.5638 3.23549 17.5638 3.94826 17.1242 4.38789L4.38803 17.124C3.9484 17.5637 3.23563 17.5637 2.79601 17.124Z" fill="currentColor"/></svg>`;

	removeBtn.addEventListener('click', () => {
		wrapper.remove();

		filesStore = filesStore.filter((f) => f !== file);

		updateInputFiles(input);
	});

	wrapper.appendChild(removeBtn);
	wrapper.appendChild(img);

	return wrapper;
}

function updateInputFiles(input) {
	const dt = new DataTransfer();
	filesStore.forEach((file) => dt.items.add(file));
	input.files = dt.files;
}

function markAsFilled(container) {
	container.classList.add('has-image');
}

window.addEventListener('load', initUploadComponent);
