/* Reset some defaults */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  line-height: 1.6;
  background-color: #f4f4f4;
  color: #333;
  padding: 20px;
}

header {
  text-align: center;
  padding: 30px 0;
  background-color: #0077cc;
  color: white;
}

nav ul {
  display: flex;
  justify-content: center;
  list-style: none;
  margin: 20px 0;
}

nav ul li {
  margin: 0 15px;
}

nav ul li a {
  text-decoration: none;
  color: #0077cc;
  font-weight: bold;
}

section {
  margin: 40px 0;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
}

.project-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.project {
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background-color: #fafafa;
}

form input,
form textarea {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 4px;
}

form button {
  background-color: #0077cc;
  color: white;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}

form button:hover {
  background-color: #005fa3;
}

footer {
  text-align: center;
  padding: 20px 0;
  margin-top: 40px;
  color: #666;
}


