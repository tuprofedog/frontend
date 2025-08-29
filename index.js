document.getElementById('form').addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Get the input value
    const firstName = document.getElementById('fname');
    const lastName = document.getElementById('lname');

    if(!firstName.value || !lastName.value) {
        document.getElementById('errors').innerText = 'Please fill in both fields.';
        return; // Stop further execution if fields are empty
    }

    // Display the values in an alert
    console.log(`First Name: ${firstName}\nLast Name: ${lastName}`);

    httpRequests(); // Call the function to fetch products
});

document.getElementById('fname').addEventListener('input', () => {
    document.getElementById('errors').innerText = ''; // Clear errors on input
});

document.getElementById('lname').addEventListener('input', () => { 
    document.getElementById('errors').innerText = ''; // Clear errors on input
});

async function httpRequests() {
    try {
        const products = await fetch('https://fakestoreapi.com/products');
        const data = await products.json();
        console.log(data); // Log the fetched data
        const elem = document.getElementById('container');
        data.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <h3>${product.title}</h3>
                <p>Price: $${product.price}</p>
                <img src="${product.image}" alt="${product.title}" width="100">
            `;
            elem.appendChild(productDiv);
        });
    } catch (error) {
        console.error('Error in httpRequests:', error);
    }
}