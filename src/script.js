document.addEventListener('DOMContentLoaded', () => {
	//alert('Привет друг!)\nЯ очень стараюсь на курсе, и отдаю на это всё своё время. Но этого не достаточно. Был бы очень тебе благодарен, если бы ты дал мне немного времени, и мы бы обсудили это в discord.\nХорошего дня! =)');
	const wrapper = document.createElement('div');
	wrapper.classList.add('wrapper');
	document.body.prepend(wrapper);

	const createEl = (htmlElement, cssClass, parent, textContent) => {
		const element = document.createElement(htmlElement);
		if (cssClass) {
			element.classList.add(cssClass);
		};
		if (textContent) {
			element.textContent = textContent;
		};
		parent.appendChild(element);
		return element;
	};

	const bgContainer = createEl('div', 'bg-container', wrapper);

	//add audio
	const audioBlack = createEl('audio', null, bgContainer);
	audioBlack.setAttribute('src', '..//assets/sounds/black.mp3');
	const audioCross = createEl('audio', null, bgContainer);
	audioCross.setAttribute('src', '..//assets/sounds/x.mp3');
	const audioEmpty = createEl('audio', null, bgContainer);
	audioEmpty.setAttribute('src', '..//assets/sounds/empty.mp3');
	const audioWin = createEl('audio', null, bgContainer);
	audioWin.setAttribute('src', '..//assets/sounds/win.mp3');
	const audioSol = createEl('audio', null, bgContainer);
	audioSol.setAttribute('src', '..//assets/sounds/solution.mp3');
	const audioBtns = createEl('audio', null, bgContainer);
	audioBtns.setAttribute('src', '..//assets/sounds/buttons.mp3');
	

	//generate game-list
	const select = createEl('div', 'select', bgContainer);
	const ul = createEl('ul', 'select__ul', select, 'Select a picture (5 x 5):');
	const liTower = createEl('li', 'select__li', ul, 'Tower');
	const liSnowflake = createEl('li', 'select__li', ul, 'Snowflake');
	const liHourglass = createEl('li', 'select__li', ul, 'Hourglass');
	const liSkull = createEl('li', 'select__li', ul, 'Skull');
	const liCross = createEl('li', 'select__li', ul, 'Cross');

	//generate game-board
	const tblContainer = createEl('div', 'table-container', bgContainer);
	const solutionBtn = createEl('button', 'btns', tblContainer, 'Solution');
	const table = createEl('table', 'table', tblContainer);

	const colGroup = createEl('colgroup', 'table__colgroup', table);
	const col = createEl('col', null, colGroup);
	col.setAttribute('span', '3');

	const tbody = createEl('tbody', null, table);

	for (let i = 0; i < 3; i++) {
		const tr = createEl('tr', null, tbody);

		if (i === 2) {
			tr.classList.add('table__top-row');
		};

		if (i === 0) {
			const mergedСell = createEl('th', 'mc', tr);
			mergedСell.setAttribute('rowspan', '3');
			mergedСell.setAttribute('colspan', '3');
			const mcContainer = createEl('div', 'mc__container', mergedСell);
	
			const mcStopwatch = createEl('div', 'mc__stopwatch', mcContainer, '00:00');
			const mcButton = createEl('button', 'mc__btn', mcContainer, 'Reset game!');
		};

		const d = createEl('th', `d${8 - i}`, tr);
		const e = createEl('th', `e${8 - i}`, tr);
		const f = createEl('th', `f${8 - i}`, tr);
		const g = createEl('th', `g${8 - i}`, tr);
		const h = createEl('th', `h${8 - i}`, tr);
	};

	for (let i = 0; i < 5; i++) {
		const tr = createEl('tr', null, tbody);
		const a = createEl('th', `a${5 - i}`, tr);
		const b = createEl('th', `b${5 - i}`, tr);
		const c = createEl('th', `c${5 - i}`, tr);

		const d = createEl('td', `d${5 - i}`, tr);
		createEl('span', 'span', d);
		const e = createEl('td', `e${5 - i}`, tr);
		createEl('span', 'span', e);
		const f = createEl('td', `f${5 - i}`, tr);
		createEl('span', 'span', f);
		const g = createEl('td', `g${5 - i}`, tr);
		createEl('span', 'span', g);
		const h = createEl('td', `h${5 - i}`, tr);
		createEl('span', 'span', h);
	};

	const answers = {
		tower: [
			{d5: true, e5: null, f5: true, g5: null, h5: true},
			{d4: true, e4: true, f4: true, g4: true, h4: true},
			{d3: null, e3: true, f3: true, g3: true, h3: null},
			{d2: null, e2: true, f2: null, g2: true, h2: null},
			{d1: null, e1: true, f1: true, g1: true, h1: null}
		],
		snowflake: [
			{d5: true, e5: null, f5: true, g5: null, h5: true},
			{d4: null, e4: true, f4: true, g4: true, h4: null},
			{d3: true, e3: true, f3: null, g3: true, h3: true},
			{d2: null, e2: true, f2: true, g2: true, h2: null},
			{d1: true, e1: null, f1: true, g1: null, h1: true}
		],
		hourglass: [
			{d5: true, e5: true, f5: true, g5: true, h5: true},
			{d4: null, e4: true, f4: true, g4: true, h4: null},
			{d3: null, e3: null, f3: true, g3: null, h3: null},
			{d2: null, e2: true, f2: null, g2: true, h2: null},
			{d1: true, e1: true, f1: true, g1: true, h1: true}
		],
		skull: [
			{d5: null, e5: true, f5: true, g5: true, h5: null},
			{d4: true, e4: true, f4: true, g4: true, h4: true},
			{d3: true, e3: null, f3: true, g3: null, h3: true},
			{d2: true, e2: true, f2: true, g2: true, h2: true},
			{d1: null, e1: true, f1: null, g1: true, h1: null}
		],
		cross: [
			{d5: null, e5: true, f5: true, g5: true, h5: null},
			{d4: true, e4: true, f4: null, g4: true, h4: true},
			{d3: true, e3: null, f3: null, g3: null, h3: true},
			{d2: true, e2: true, f2: null, g2: true, h2: true},
			{d1: null, e1: true, f1: true, g1: true, h1: null}
		]
	};

	const clues = {
		tower: [
			{d8: null, e8: null, f8: null, g8: null, h8: null},
			{d7: null, e7: null, f7: 3, g7: null, h7: null},
			{d6: 2, e6: 4, f6: 1, g6: 4, h6: 2},
			{a5: 1, b5: 1, c5: 1},
			{a4: null, b4: null, c4: 5},
			{a3: null, b3: null, c3: 3},
			{a2: null, b2: 1, c2: 1},
			{a1: null, b1: null, c1: 3}
		],
		snowflake: [
			{d8: 1, e8: null, f8: null, g8: null, h8: 1},
			{d7: 1, e7: null, f7: 2, g7: null, h7: 1},
			{d6: 1, e6: 3, f6: 2, g6: 3, h6: 1},
			{a5: 1, b5: 1, c5: 1},
			{a4: null, b4: null, c4: 3},
			{a3: null, b3: 2, c3: 2},
			{a2: null, b2: null, c2: 3},
			{a1: 1, b1: 1, c1: 1}
		],
		hourglass: [
			{d8: null, e8: null, f8: null, g8: null, h8: null},
			{d7: 1, e7: 2, f7: 3, g7: 2, h7: 1},
			{d6: 1, e6: 2, f6: 1, g6: 2, h6: 1},
			{a5: null, b5: null, c5: 5},
			{a4: null, b4: null, c4: 3},
			{a3: null, b3: null, c3: 1},
			{a2: null, b2: 1, c2: 1},
			{a1: null, b1: null, c1: 5}
		],
		skull: [
			{d8: null, e8: null, f8: null, g8: null, h8: null},
			{d7: null, e7: 2, f7: null, g7: 2, h7: null},
			{d6: 3, e6: 2, f6: 4, g6: 2, h6: 3},
			{a5: null, b5: null, c5: 3},
			{a4: null, b4: null, c4: 5},
			{a3: 1, b3: 1, c3: 1},
			{a2: null, b2: null, c2: 5},
			{a1: null, b1: 1, c1: 1}
		],
		cross: [
			{d8: null, e8: null, f8: null, g8: null, h8: null},
			{d7: null, e7: 2, f7: 1, g7: 2, h7: null},
			{d6: 3, e6: 2, f6: 1, g6: 2, h6: 3},
			{a5: null, b5: null, c5: 3},
			{a4: null, b4: 2, c4: 2},
			{a3: null, b3: 1, c3: 1},
			{a2: null, b2: 2, c2: 2},
			{a1: null, b1: null, c1: 3}
		]
	};
	
	//add start picture
	let answersItemContent = answers['tower'];
	let cluesItemContent = clues['tower'];
	ul.children[0].classList.add('red');
	
	const selectPicture = () => {
	
		for (let j = 0; j < answersItemContent.length; j++) {
			const itemRow = answersItemContent[j];
		
			for (let key in itemRow) {
		
				if (itemRow.hasOwnProperty(key)) {
					const value = itemRow[key];
					const find = document.querySelector(`.${key}`);
					find.dataset.value = value;
				};
			};
		};
		
		for (let k = 0; k < cluesItemContent.length; k++) {
			const itemRow = cluesItemContent[k];
		
			for (let key in itemRow) {
		
				if (itemRow.hasOwnProperty(key)) {
					const value = itemRow[key];
					const find = document.querySelector(`.${key}`);
		
					if (value !== null) {
						find.textContent = value;
					} else {
						find.textContent = null;
					};
				};
			};
		};
	};
	selectPicture();
	
	//add select picture
	for (let i = 0; i < ul.children.length; i++) {
		const ulChild = ul.children[i];
	
		ulChild.addEventListener('click', () => {
			answersItemContent = answers[ulChild.textContent.toLowerCase()];
			cluesItemContent = clues[ulChild.textContent.toLowerCase()];
			for (let j = 0; j < ul.children.length; j++) {
				ul.children[j].classList.remove('red');
			}
			ulChild.classList.add('red');
			audioBtns.currentTime = 0;
			audioBtns.play();
			selectPicture();
		});
	
	};
	
	//ganerate modal
	const modal = createEl('div', 'modal', bgContainer);
	const modalText = createEl('h2', 'modal__text', modal, "Great! You have solved the nonogram!");
	const modalButton = createEl('button', 'modal__button', modal, "Continue!");
	modalButton.addEventListener('click', () => {
		modal.style.visibility = 'hidden';
	});
	
	//check modal conditions
	const letters = ['d', 'e', 'f', 'g', 'h'];
	const numbers = [5, 4, 3, 2, 1];
	
	const checkModalConditions = () => {
		for (let i = 0; i < letters.length; i++) {
			for (let j = 0; j < numbers.length; j++) {
				const find = document.querySelector(`.${letters[i]}${numbers[j]}`);
				const findSpan = find.children[0];
	
				if ((find.dataset.value === 'true' && !findSpan.classList.contains('black')) ||
					(find.dataset.value === 'null' && findSpan.classList.contains('black'))) {
					return false;
				};
			};
		};
		return true;
	};
	
	//add win logic
	for (let i = 0; i < letters.length; i++) {
		for (let j = 0; j < numbers.length; j++) {
			const find = document.querySelector(`.${letters[i]}${numbers[j]}`);
			const findSpan = find.children[0];
	
			find.addEventListener('contextmenu', (event) => {
				event.preventDefault();
				findSpan.classList.toggle('cross');
				audioCross.currentTime = 0;
				audioCross.play();
	
				if (findSpan.classList.contains('cross')) {
					findSpan.textContent = "✗";
					findSpan.classList.remove('black');
				} else {
					findSpan.textContent = null;
				}
	
				if (!findSpan.classList.contains('cross')) {
					audioCross.pause();
					audioEmpty.currentTime = 0;
					audioEmpty.play()
				};
	
				if (checkModalConditions()) {
					modal.style.visibility = 'visible';
					audioWin.currentTime = 0;
					audioWin.play();
				};
			});
	
			find.addEventListener('click', () => {
				findSpan.classList.toggle('black');
				audioBlack.currentTime = 0;
				audioBlack.play();
	
				if (findSpan.classList.contains('black')) {
					findSpan.classList.remove('cross');
					findSpan.textContent = null;
				};
	
				if (!findSpan.classList.contains('black')) {
					audioBlack.pause();
					audioEmpty.currentTime = 0;
					audioEmpty.play()
				};
	
				if (checkModalConditions()) {
					modal.style.visibility = 'visible';
					audioWin.currentTime = 0;
					audioWin.play();
				};
			});
		};
	};
	
	//generate score-table
	const score = createEl('div', 'score', bgContainer);
	const scoreUl = createEl('ul', 'score__ul', score, 'Score Table:');
	
	for (let i = 0; i < 5; i++) {
		createEl('li', 'score__li', scoreUl, `${i + 1}) `);
	};
	
	//add reset-button logic
	const resetGame = () => {
		const mcButton = document.querySelector('.mc__btn');
	
		mcButton.addEventListener('click', () => {
			const span = document.querySelectorAll('.span');
	
			span.forEach((value) => {
				audioBtns.currentTime = 0;
				audioBtns.play();
				value.classList.remove('cross');
				value.classList.remove('black');
				value.textContent = null;
			});
		});
	};
	resetGame();
	
	//add solution-button logic
	solutionBtn.addEventListener('click', () => {
		audioBtns.currentTime = 0;
		audioBtns.play();
		resetGame();
	
		for (let i = 0; i < letters.length; i++) {
			for (let j = 0; j < numbers.length; j++) {
				const find = document.querySelector(`.${letters[i]}${numbers[j]}`);
				const findSpan = find.children[0];
	
				if (find.dataset.value === 'true') {
					findSpan.classList.add('black');
				};
				if (find.dataset.value === 'null') {
					findSpan.classList.add('cross');
					findSpan.textContent = "✗";
				};
			};
		};
	
	});

});