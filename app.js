@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Poppins', sans-serif;
}

/* NAVBAR */
nav {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  padding: 1rem 2rem;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

nav ul {
  display: flex;
  gap: 1.5rem;
  list-style: none;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s;
}

nav a:hover {
  text-decoration: underline;
}

/* SECTIONS */
.section {
  padding: 3rem 1.5rem;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

body {
  background: #f5f7fa;
}

/* CONTACT FORM */
.container {
  background: #fff;
  padding: 2.5rem 3rem;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  max-width: 400px;
  width: 90%;
  animation: fadeIn 0.6s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  text-align: center;
  color: #777;
  margin-bottom: 1.5rem;
}

.input-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.3rem;
  font-weight: 500;
}

input, textarea {
  width: 100%;
  padding: 10px;
  border: 1.5px solid #ccc;
  border-radius: 10px;
  outline: none;
  transition: 0.3s;
}

input:focus, textarea:focus {
  border-color: #4facfe;
  box-shadow: 0 0 5px rgba(79, 172, 254, 0.4);
}

.btn {
  width: 100%;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: #fff;
  border: none;
  padding: 10px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  transform: translateY(-2px);
}

.error-message {
  color: #e74c3c;
  font-size: 0.8rem;
  display: none;
}

.success-message {
  text-align: center;
  color: #27ae60;
  margin-top: 10px;
}

/* TO-DO LIST */
.todo-container {
  background: #fff;
  padding: 2rem 2.5rem;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  width: 400px;
  max-width: 90%;
  animation: fadeIn 0.6s ease-in-out;
}

.input-box {
  display: flex;
  margin-bottom: 1rem;
}

.input-box input {
  flex: 1;
  padding: 10px;
  border: 2px solid #ccc;
  border-radius: 10px;
  outline: none;
  font-size: 1rem;
}

.input-box input:focus {
  border-color: #4facfe;
}

.input-box button {
  margin-left: 10px;
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: 0.3s;
}

.input-box button:hover {
  transform: scale(1.05);
}

ul {
  list-style: none;
}

li {
  background: #f9f9f9;
  padding: 10px 12px;
  border-radius: 10px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

li.completed {
  text-decoration: line-through;
  color: #888;
  background: #eaeaea;
}

li button {
  background: none;
  border: none;
  color: #ff4b5c;
  cursor: pointer;
  font-size: 1.1rem;
}

footer {
  text-align: center;
  padding: 1rem;
  background: #222;
  color: white;
  font-size: 0.9rem;
}
