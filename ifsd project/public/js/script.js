// Example code for client-side interactions

// Function to fetch user data from the server
function fetchUserData(userId) {
    fetch(`/user/${userId}`)
        .then(response => response.json())
        .then(data => {
            // Update the DOM with the user data
            console.log(data);
        })
        .catch(error => console.error('Error:', error));
}

// Function to update user data using a PUT request
function updateUser(userId, userData) {
    fetch(`/user/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(data => {
        // Handle response from server
        console.log(data);
    })
    .catch(error => console.error('Error:', error));
}
