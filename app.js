'use strict'
window.addEventListener('DOMContentLoaded', () => {
	const openBtn = document.querySelector('#openBtn'),
		closeBtn = document.querySelector('#closeBtn'),
		editModal = document.querySelector('#editModal'),
		editForm = document.querySelector('#editForm')

	openBtn.addEventListener('click', () => {
		editModal.classList.remove('hidden')
	})

	closeBtn.addEventListener('click', () => {
		editModal.classList.add('hidden')
	})

	let profile = {
		name: '',
		age: '',
		email: '',
		city: '',
		image: '',
	}

	editForm.addEventListener('submit', e => {
		e.preventDefault()
		const inputName = document.querySelector('#inputName').value,
			inputAge = document.querySelector('#inputAge').value,
			inputEmail = document.querySelector('#inputEmail').value,
			inputCity = document.querySelector('#inputCity').value,
			inputImg = document.querySelector('#inputImg').files[0]

		profile = {
			...profile,
			name: inputName,
			age: inputAge,
			city: inputCity,
			email: inputEmail,
			image: inputImg ? URL.createObjectURL(inputImg) : profile.image,
		}

		updateProfile()
		editModal.classList.add('hidden')

		document.querySelector('#inputName').value = ''
		document.querySelector('#inputAge').value = ''
		document.querySelector('#inputEmail').value = ''
		document.querySelector('#inputCity').value = ''
		document.querySelector('#inputImg').value = ''
	})

	function updateProfile() {
		const { name, age, email, city, image } = profile
		document.querySelector('#profileName').textContent = name
		document.querySelector('#profileAge').textContent = age
		document.querySelector('#profileEmail').textContent = email
		document.querySelector('#profileCity').textContent = city
		document.querySelector('#profileImg').src = image
	}
})
