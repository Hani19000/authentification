// Gestion des formulaires de connexion et inscription

document.addEventListener('DOMContentLoaded', function() {
    // LOGIN
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const alertBox = document.getElementById('loginAlert');
            alertBox.style.display = 'none';
            try {
                // Remplace l'URL par celle de ton backend
                const response = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await response.json();
                if (response.ok) {
                    // Stocke le token si besoin
                    localStorage.setItem('token', data.token);
                    window.location.href = 'protected.html';
                } else {
                    alertBox.textContent = data.message || "Erreur d'authentification";
                    alertBox.style.display = 'block';
                }
            } catch (err) {
                alertBox.textContent = "Erreur serveur";
                alertBox.style.display = 'block';
            }
        });
    }

    // REGISTER
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const username = document.getElementById('registerUsername').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const alertBox = document.getElementById('registerAlert');
            alertBox.style.display = 'none';
            try {
                // Remplace l'URL par celle de ton backend
                const response = await fetch('http://localhost:5000/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password })
                });
                const data = await response.json();
                if (response.ok) {
                    window.location.href = 'login.html';
                } else {
                    alertBox.textContent = data.message || "Erreur lors de l'inscription";
                    alertBox.style.display = 'block';
                }
            } catch (err) {
                alertBox.textContent = "Erreur serveur";
                alertBox.style.display = 'block';
            }
        });
    }

    // PROTECTED PAGE (logout)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
        });
    }
});
