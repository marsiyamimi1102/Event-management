// Simulated "database" for users
const usersDB = JSON.parse(localStorage.getItem('usersDB')) || [];

// Current user state
let currentUser = null;

// Event data
const events = [{
        id: 1,
        name: "Annual Tech Conference 2025",
        date: "2025-11-15",
        description: "A gathering of tech enthusiasts, developers, and industry leaders.",
        status: "upcoming"
    },
    {
        id: 2,
        name: "AI Summit 2024",
        date: "2024-07-10",
        description: "An exclusive summit discussing advancements in Artificial Intelligence.",
        status: "previous"
    },
    {
        id: 3,
        name: "Startup Expo 2025",
        date: "2025-10-18",
        description: "An ongoing event showcasing innovative startups across Bangladesh.",
        status: "ongoing"
    }
];

const container = document.getElementById('container');

// Helper: Save users to localStorage
function saveUsers() {
    localStorage.setItem('usersDB', JSON.stringify(usersDB));
}

// Show login form
function showLogin() {
    container.innerHTML = `
    <h2>Login</h2>
    <div id="message"></div>
    <form id="login-form">
      <input type="email" id="login-email" placeholder="Email" required />
      <input type="password" id="login-password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>
    <p>Don't have an account? <a href="#" id="show-register">Register here</a></p>
  `;

    document.getElementById('show-register').addEventListener('click', e => {
        e.preventDefault();
        showRegister();
    });

    document.getElementById('login-form').addEventListener('submit', e => {
        e.preventDefault();
        loginUser();
    });
}

// Show registration form
function showRegister() {
    container.innerHTML = `
    <h2>Register</h2>
    <div id="message"></div>
    <form id="register-form">
      <input type="text" id="reg-name" placeholder="Full Name" required />
      <input type="email" id="reg-email" placeholder="Email" required />
      <input type="password" id="reg-password" placeholder="Password" required />
      <button type="submit">Register</button>
    </form>
    <p>Already have an account? <a href="#" id="show-login">Login here</a></p>
  `;

    document.getElementById('show-login').addEventListener('click', e => {
        e.preventDefault();
        showLogin();
    });

    document.getElementById('register-form').addEventListener('submit', e => {
        e.preventDefault();
        registerUser();
    });
}

// Register user function
function registerUser() {
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    const messageDiv = document.getElementById('message');

    if (usersDB.find(u => u.email === email)) {
        messageDiv.textContent = "Email already registered!";
        return;
    }

    // Save user
    usersDB.push({ name, email, password });
    saveUsers();

    messageDiv.style.color = 'green';
    messageDiv.textContent = "Registration successful! Redirecting to login...";
    setTimeout(showLogin, 1500);
}

// Login user function
function loginUser() {
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    const messageDiv = document.getElementById('message');

    const user = usersDB.find(u => u.email === email && u.password === password);
    if (!user) {
        messageDiv.textContent = "Invalid email or password.";
        return;
    }

    currentUser = user;
    showEventPage();
}

// Show event page after login
function showEventPage() {
    container.innerHTML = `
    <h2>Welcome, ${currentUser.name}</h2>
    <div id="event-list">
      <h3>Event List</h3>
      ${events.map(e => `
        <div class="event-card ${e.status}">
          <h4>${e.name}</h4>
          <p><strong>Date:</strong> ${e.date}</p>
          <p>${e.description}</p>
          <p><em>Status:</em> ${e.status.toUpperCase()}</p>
          <button onclick="requestParticipation(${e.id})">Request Participation</button>
        </div>
      `).join('')}
    </div>
    <button id="logout-btn">Logout</button>
  `;

  document.getElementById('logout-btn').addEventListener('click', () => {
    currentUser = null;
    showLogin();
  });
}

// Request participation
function requestParticipation(eventId) {
  const event = events.find(e => e.id === eventId);
  alert(`Participation request sent for "${event.name}"`);
  sendConfirmationEmail(currentUser.email, event);
}

// Simulate sending confirmation email
function sendConfirmationEmail(email, event) {
  alert(`Confirmation email sent to ${email} for event "${event.name}".`);
}

// Initial load
showLogin();