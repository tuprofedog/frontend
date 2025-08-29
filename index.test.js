/**
 * @jest-environment jsdom
 */

// Mock the global fetch function
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      { title: 'Product 1', price: 10, image: 'image1.jpg' },
      { title: 'Product 2', price: 20, image: 'image2.jpg' },
    ]),
  })
);

describe('Form Submission', () => {
  beforeEach(() => {
    jest.resetModules();
    document.body.innerHTML = `
      <div id="container">
        <form id="form">
            <input type="text" id="fname" />
            <input type="text" id="lname" />
            <button type="submit">Submit</button>
        </form>
        <div id="errors"></div>
      </div>
    `;
    fetch.mockClear();
    require('./index');
  });

  test('shows error message when fields are empty', () => {
    const form = document.getElementById('form');
    form.dispatchEvent(new Event('submit'));

    const errors = document.getElementById('errors').innerText;
    expect(errors).toEqual('Please fill in both fields.');
    expect(fetch).not.toHaveBeenCalled();
  });

  test('clears error message on input', () => {
    const fname = document.getElementById('fname');
    const lname = document.getElementById('lname');
    const errorsDiv = document.getElementById('errors');

    // Simulate error
    errorsDiv.innerText = 'Please fill in both fields.';

    fname.value = 'John';
    fname.dispatchEvent(new Event('input', { bubbles: true }));
    expect(errorsDiv.innerText).toBe('');

    // Simulate error again
    errorsDiv.innerText = 'Please fill in both fields.';

    lname.value = 'Doe';
    lname.dispatchEvent(new Event('input', { bubbles: true }));
    expect(errorsDiv.innerText).toBe('');
  });

  test('fetches products and displays them on valid submission', async () => {
    const fname = document.getElementById('fname');
    const lname = document.getElementById('lname');
    const form = document.getElementById('form');

    fname.value = 'John';
    lname.value = 'Doe';

    form.dispatchEvent(new Event('submit'));

    // Wait for the fetch and DOM updates
    await new Promise(resolve => setTimeout(resolve, 10));

    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products');

    const products = document.querySelectorAll('.product');
    expect(products.length).toBe(2);
    expect(products[0].innerHTML).toContain('Product 1');
    expect(products[1].innerHTML).toContain('Product 2');
  });
});