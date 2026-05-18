function handleLogin(event) {
event.preventDefault();

	//info
	const username = document.getElementById('username').value.trim();
	const email = document.getElementById('email').value.trim();
	const password = document.getElementById('password').value;

	//clear error
	document.getElementById('usernameError').style.display = 'none';
	document.getElementById('emailError').style.display = 'none';
	document.getElementById('passwordError').style.display = 'none';

	//validation
	let isValid = true;

	//username validation
	if (username === '') {
		document.getElementById('usernameError').textContent = 'Username is required';
		document.getElementById('usernameError').style.display = 'block';
		isValid = false;
	}

	//email validation
	if (email === '') {
		document.getElementById('emailError').textContent = 'Email is required';
		document.getElementById('emailError').style.display = 'block';
		isValid = false;
	}

	//password validation
	if (password === '') {
		document.getElementById('passwordError').textContent = 'Password is required';
		document.getElementById('passwordError').style.display = 'block';
		isValid = false;
	}

	else if (password.length < 6) {
		document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
		document.getElementById('passwordError').style.display = 'block';
		isValid = false;
	}

	//show message success
	if (isValid) {
		console.log('Login Successful');
		document.getElementById('successMessage').style.display = 'block';
		document.getElementById('loginForm').reset();
	}









}