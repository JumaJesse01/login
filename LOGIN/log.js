// Stored users database
let users = [
    { username: "admin", password: "1234" },
    { username: "jay", password: "password123" }
];

let feedback = document.getElementById("feedback");

// Greeting function
function greet() {
    console.log("Welcome to Jay's Login System");
}

// Call greet on page load
greet();

// Login function
function Login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    
    // Validate input
    if (!username || !password) {
        showFeedback("Please fill in all fields", "error");
        return;
    }
    
    // Check credentials
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        showFeedback(`Welcome back, ${username}! Login successful.`, "success");
        console.log("Login successful for:", username);
        
        // Clear form
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
        
        // Simulate redirect after 2 seconds
        setTimeout(() => {
            feedback.innerHTML = "";
            feedback.className = "";
        }, 3000);
    } else {
        showFeedback("Invalid username or password", "error");
        console.log("Login failed - wrong credentials");
    }
}

// Register function
function register() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    
    // Validate input
    if (!username || !password) {
        showFeedback("Please fill in all fields", "error");
        return;
    }
    
    // Check if username already exists
    if (users.some(u => u.username === username)) {
        showFeedback("Username already exists. Please choose another.", "error");
        return;
    }
    
    // Check password length
    if (password.length < 5) {
        showFeedback("Password must be at least 5 characters long", "error");
        return;
    }
    
    // Add new user
    users.push({ username: username, password: password });
    showFeedback(`Account created successfully for ${username}! You can now login.`, "success");
    console.log("New account registered:", username);
    
    // Clear form
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    
    // Clear feedback after 3 seconds
    setTimeout(() => {
        feedback.innerHTML = "";
        feedback.className = "";
    }, 3000);
}

// Show feedback function with animation
function showFeedback(message, type) {
    feedback.innerHTML = message;
    feedback.className = type;
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Allow Enter key to trigger login
document.addEventListener("DOMContentLoaded", function() {
    const inputs = document.querySelectorAll("input");
    inputs.forEach(input => {
        input.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                Login();
            }
        });
    });
});
