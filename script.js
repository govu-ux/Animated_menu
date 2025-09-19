document.addEventListener('DOMContentLoaded', () => {
	const items = document.querySelectorAll('nav > ul li a');
	let currentActiveItem = null;

	const setActiveItem = (item) => {
		if (currentActiveItem) {
			currentActiveItem.classList.remove('active');
		}
		currentActiveItem = item;
		item.classList.add('active');
	};

	items.forEach(item => {
		item.addEventListener('click', () => setActiveItem(item));
	});

	if (items.length > 0) {
		setActiveItem(items[0]);
	}
});
