//signup form handling
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('signup-password-confirm').value.trim();
        const errorEl = document.getElementById('signupError');

        //error handling
        if (errorEl) {
            errorEl.textContent = "Please provide a valid email and password"; 
            //console.log(email, password);
            if (email === '') {
                errorEl.textContent = 'Email is required';
                errorEl.classList.remove('d-none'); // show the error
            }
        }

        //error handling for existing email
        const userData = JSON.parse(localStorage.getItem('users')) || [];
        const existingUser = userData.find(user => user.email === email);
        if (existingUser) {
            errorEl.textContent = 'Email already exists';
            errorEl.classList.remove('d-none');
            return;
        }

        //error handling for password confirmation
        if (password !== confirmPassword) {
            errorEl.textContent = 'Passwords do not match';
            errorEl.classList.remove('d-none');
            return;
        }

        // If no errors, proceed with signup
        userData.push({ email, password, confirmPassword });
        localStorage.setItem('users', JSON.stringify(userData));
        errorEl.textContent = 'Signup successful!';
        errorEl.classList.remove('d-none');
        window.location.href = 'login.html';
    })
}


//login form handling
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorEl = document.getElementById('loginError');

        //error handling
        if (errorEl) {
            errorEl.textContent = "Please provide a valid email and password";
        }

        const userData = JSON.parse(localStorage.getItem('users')) || [];
        const user = userData.find(user => user.email === email && user.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else {
            if (errorEl) {
                errorEl.textContent = "Invalid email or password";
            }
        }
    })
}