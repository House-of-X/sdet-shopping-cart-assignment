import {expect, test} from '@playwright/test'

//clear the cart before ecry  test cases

test.beforeEach(async({request, page}) => {
    const {items} = await (await request.get('/api/cart')).json();

    for(const item of items){
        await request.delete(`api/cart/items/${item.id}`);
    }

    await page.goto('/')
})


//Rule 20- When the cart is empty, the page shows "Your cart is empty".
test('Should Display Your Cart is Empty', async ({page}) =>{
    await expect(page.getByTestId('empty-cart')).toHaveText('Your cart is empty');
})

//Rule 17- Out-of-stock products show a disabled Out of Stock button instead.
test('Rule 17-> Disable out of stock button', async({page}) => {
    const product =  page.getByTestId('product-2');

    await expect(product.getByRole('button',{
        name: 'Out of stock'
    })).toBeDisabled();
})

//Rule 16-> In-stock products have a quantity box and an Add to Cart button.
test('Rule 16-> Add to cart button', async ({page}) => {
    await page.getByTestId('product-3').getByRole('button', {name: 'Add to Cart'}).click();

    await expect(page.getByTestId('cart-item-3')).toBeVisible();
})

// Rule 18-> The cart section shows each item's name, quantity and line total, with a Remove button.
test('calculate line total', async({page}) =>{
    const product = page.getByTestId('product-3');

    await  product.getByRole('spinbutton').fill('2');

    await product.getByRole('button', {name : 'Add to Cart'}).click();
})

//Rule  19- The cart section shows the subtotal, discount and total, and these always match the items in the cart.
test('Check Total and Subtotal', async ({page}) =>{
    await page.getByTestId('product-2').getByRole('button', {name: 'Add to Cart'}).click();

    await expect(page.getByTestId('total')).toHaveText('1500');
})
