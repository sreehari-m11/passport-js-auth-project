const { response } = require("express");

const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const response = await fetch('/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        })
    })
    const data = await response.json();

    document.getElementById('message').textContent = data.message;

    if (response.ok) {
        registerForm.reset();
        setTimeout(() => {
            window.location.href = 'index.html'
        }, 1000)
    }
}


//LOGIN
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const response = await fetch('/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        document.getElementById('message').textContent = data.message;

        if (response.ok) {
            window.location.href = 'dashboard.html'
        }
    })
}


//DASHBOARD
const welcome = document.getElementById('welcome');

if (welcome) {
    async function loadDashboard() {
        const response = await fetch('/api/dashboard');

        if (!response.ok) {
            window.location.href = 'index.html';
            return;
        }

        const data = await response.json();

        welcome.textContent = `Welcome ${data.user.name}`;

        document.getElementById('email').textContent = data.user.email;
    }

    loadDashboard();
}


//LOGOUT

const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        const response = await fetch('/auth/logout', {
            method: 'POST'
        })
        const data = await response.json();

        document.getElementById('message').textContent = data.message;

        if (response.ok) {
            window.location.href = `index.html`;
        }
    })
}


//PROFILE
const profileForm = document.getElementById('profileForm');
if (profileForm) {
    async function loadProfile() {
        const response = await fetch('/api/profile');
        if (!response.ok) {
            window.location.href = 'index.html';
            return;
        }

        const data = await response.json();

        document.getElementById('name').value = data.user.name;
        document.getElementById('email').value = data.user.email;
    }

    loadProfile();

    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        const response = await fetch('/api/profile', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email
            })
        })

        const data = await response.json();

        document.getElementById('message').textContent = data.message;
    })
}


//CHANGE PASSWORD
const passwordForm = document.getElementById('passwordForm');

if (passwordForm) {

    passwordForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const currentPassword = document.getElementById('currentPassword').value;

        const newPassword = document.getElementById('newPassword').value;

        const response = await fetch('/api/change-password', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                currentPassword,
                newPassword
            })
        })

        const data = await response.json();

        document.getElementById('passWordMessage').textContent = data.message;

        if (response.ok) {
            passwordForm.reset();
        }
    })
}