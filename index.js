const API_URL = "https://crudcrud.com/api/f590adc759ad42c69294feef73cf8de5/userDetails";

let editUserId = null; // store _id when editing

// CREATE or UPDATE user
function handleFormSubmit(event) {
  event.preventDefault();

  const userDetails = {
    username: event.target.username.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
  };

  if (editUserId) {
    // UPDATE (PUT)
    axios
      .put(`${API_URL}/${editUserId}`, userDetails)
      .then(() => {
        console.log("User updated successfully");
        editUserId = null;
        document.getElementById("submitBtn").textContent = "Submit";
        getAllUsers(); // refresh list
      })
      .catch((err) => console.log(err));
  } else {
    // CREATE (POST)
    axios
      .post(API_URL, userDetails)
      .then((response) => {
        displayUserOnScreen(response.data);
      })
      .catch((error) => console.log(error));
  }

  // Clear form inputs
  event.target.reset();
}

// READ (GET) — fetch all users on page load
window.addEventListener("DOMContentLoaded", getAllUsers);

function getAllUsers() {
  axios
    .get(API_URL)
    .then((response) => {
      const userList = document.getElementById("userList");
      userList.innerHTML = ""; // clear existing list
      response.data.forEach((user) => displayUserOnScreen(user));
    })
    .catch((error) => console.log(error));
}

// DISPLAY user on screen
function displayUserOnScreen(userDetails) {
  const userList = document.getElementById("userList");

  const userItem = document.createElement("li");
  userItem.className = 'list-group-item text-center text-muted';
  userItem.textContent = `${userDetails.username} - ${userDetails.email} - ${userDetails.phone} `;

  // Delete button 
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className="btn btn-danger btn-sm ms-2";

  deleteBtn.addEventListener("click", () => {
    // DELETE
    axios
      .delete(`${API_URL}/${userDetails._id}`)
      .then(() => {
        userList.removeChild(userItem);
        console.log("User deleted successfully");
      })
      .catch((err) => console.log(err));
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className="btn btn-danger btn-sm ms-2";
  

  editBtn.addEventListener("click", () => {
    // Fill form with current details
    document.getElementById("username").value = userDetails.username;
    document.getElementById("email").value = userDetails.email;
    document.getElementById("phone").value = userDetails.phone;
    document.getElementById("submitBtn").textContent = "Update";

    // Save the _id for PUT request
    editUserId = userDetails._id;
  });

  userItem.appendChild(editBtn);
  userItem.appendChild(deleteBtn);
  userList.appendChild(userItem);
}
