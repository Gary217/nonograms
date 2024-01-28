document.addEventListener('DOMContentLoaded', () => {
	const wrapper = document.createElement('div');
	wrapper.classList.add('wrapper');
	document.body.prepend(wrapper);

	const createEl = (htmlElement, cssClass, parent) => {
		const element = document.createElement(htmlElement);
		if (cssClass) {
			element.classList.add(cssClass);
		}
		parent.appendChild(element);
		return element;
	};

	//generate game board
	const table = createEl('table', 'table', wrapper);
	const tbody = createEl('tbody', null, table);

	for (let i = 0; i < 3; i++) {
		const tr = createEl('tr', null, tbody);

		if (i === 0) {
			const tableImgCont = createEl('th', 'table__img-container', tr);
			tableImgCont.setAttribute('rowspan', '3');
			tableImgCont.setAttribute('colspan', '3');
	
			const tableImg = createEl('img', 'table__img', tableImgCont);
			tableImg.setAttribute('src', '../assets/tower.png');
			tableImg.setAttribute('alt', 'Tower');
		}

		createEl('th', null, tr);
		createEl('th', null, tr);
		createEl('th', null, tr);
		createEl('th', null, tr);
		createEl('th', null, tr);
	};

	for (let i = 0; i < 5; i++) {
		const tr = createEl('tr', null, tbody);
		createEl('th', null, tr);
		createEl('th', null, tr);
		createEl('th', null, tr);

		createEl('td', null, tr);
		createEl('td', null, tr);
		createEl('td', null, tr);
		createEl('td', null, tr);
		createEl('td', null, tr);
	};


	
});