(() => {
	'use strict';

	const builder = document.getElementById('mtdev-team-builder');
	const editor = document.getElementById('mtdev_content');
	const button = document.getElementById('mtdev-add-member');
	const status = document.getElementById('mtdev-team-status');

	if (!builder || !editor || !button || !status) {
		return;
	}

	const getFields = () => [...builder.querySelectorAll('[data-key]')];
	const socialRows = document.getElementById('mtdev-social-rows');
	const socialTemplate = document.getElementById('mtdev-social-template');
	const addSocial = document.getElementById('mtdev-add-social');

	if (socialRows && socialTemplate && addSocial) {
		addSocial.addEventListener('click', () => {
			const row = socialTemplate.content.firstElementChild.cloneNode(true);
			socialRows.appendChild(row);
			row.querySelector('input').focus();
		});

		socialRows.addEventListener('click', event => {
			const remove = event.target.closest('.mtdev-remove-social');

			if (remove) {
				remove.closest('.mtdev-social-row').remove();
				addSocial.focus();
			}
		});
	}
	const nameField = builder.querySelector('[data-key="Name"]');

	if (!nameField) {
		return;
	}

	function addMember() {
		const name = nameField.value.trim();

		if (!name) {
			status.textContent = builder.dataset.empty;
			nameField.focus();
			return;
		}

		const member = getFields()
			.filter(field => field.value.trim())
			.map(field => `\t${field.dataset.key}: ${field.value.trim()}`)
			.join('\n');

		const content = editor.value;
		const team = content.match(/^[ \t]*\/\*[ \t]*TEAM[ \t]*\*\/[ \t]*$/im);

		if (!team) {
			editor.value = `/* TEAM */\n\n${member}\n\n${content}`;
		} else {
			const start = team.index + team[0].length;
			const remaining = content.slice(start);
			const next = remaining.match(/^[ \t]*\/\*[^*\r\n]+\*\/[ \t]*$/m);
			const end = next ? start + next.index : content.length;
			const before = content.slice(0, end);
			const after = content.slice(end);

			const separator = before.endsWith('\n\n')
				? ''
				: before.endsWith('\n') ? '\n' : '\n\n';

			editor.value = before + separator + member + '\n\n' + after;
		}

		editor.dispatchEvent(new Event('input', { bubbles: true }));

		getFields().forEach(field => {
			field.value = '';
		});

		if (socialRows) {
			socialRows.textContent = '';
		}

		status.textContent = `${name}: ${builder.dataset.added}`;
		nameField.focus();
	}

	button.addEventListener('click', addMember);

	builder.addEventListener('keydown', event => {
		if (
			event.target.matches('[data-key]') &&
			event.key === 'Enter' &&
			!event.isComposing
		) {
			event.preventDefault();
			addMember();
		}
	});

	builder.hidden = false;
})();
