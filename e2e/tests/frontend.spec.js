import {test,expect} from "@playwright/test"

test('The page lists every product with its name, price and stock',async({page})=>{
    await page.goto("http://localhost:5173/");
   
      await page.getByRole('heading', { name: 'Products' }).click();
  await page.getByTestId('product-1').getByText('Blender').click();
  await page.getByTestId('product-1').getByText('₹').click();
  await page.getByTestId('product-1').getByText('in stock').click();
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-2').getByText('Chopper').click();
  await page.getByTestId('product-2').getByText('₹').click();
  await page.getByTestId('product-2').getByText('in stock').click();
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click(); 
  await page.pause()
  await page.getByText('Kettle').click();
  await page.getByTestId('product-3').getByText('₹').click();
  await page.getByTestId('product-3').getByText('in stock').click();
  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByText('Cooktop').click();
  await page.getByTestId('product-4').getByText('₹').click();
  await page.getByText('Out of stock', { exact: true }).click();
});

test("In-stock products have a quantity box and an Add to Cart button",async({page})=>{
    await page.goto("http://localhost:5173/");
    await page.pause();
      await page.getByTestId('product-1').getByText('in stock').click();
  await page.getByRole('spinbutton', { name: 'Quantity for Blender' }).click();
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-2').getByText('in stock').click();
  await page.getByRole('spinbutton', { name: 'Quantity for Chopper' }).click();
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-3').getByText('in stock').click();
  await page.getByRole('spinbutton', { name: 'Quantity for Kettle' }).click();
  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByText('Out of stock', { exact: true }).click();

});

test("Out-of-stock products show a disabled Out of Stock button instead",async({page})=>{
    await page.goto("http://localhost:5173/");
    await page.pause();
    await expect(page.getByRole('button',{name:'Out of Stock'})).toHaveCount(1);
});

test("The cart section shows each item's name, quantity and line total, with a Remove button",async({page})=>{
await page.goto("http://localhost:5173/");

  await page.getByTestId('product-1').getByText('Blender').click();
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-2').getByText('Chopper').click();
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click(); 
  await page.getByText('Kettle').click();
  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();

  await page.pause();
    await page.getByRole('heading', { name: 'Your Cart' }).click();
  await page.getByRole('cell', { name: 'Blender' }).click();
  await expect(page.getByTestId('cart-item-1').getByRole('button',{name:'Remove'})).toHaveCount(1);
  await page.getByRole('cell', { name: 'Chopper' }).click();
  await expect(page.getByTestId('cart-item-2').getByRole('button',{name:'Remove'})).toHaveCount(1);
   await page.getByRole('cell', { name: 'Kettle' }).click();
   await expect(page.getByTestId('cart-item-3').getByRole('button',{name:'Remove'})).toHaveCount(1);

});

test("The cart section shows the subtotal, discount and total, and these always match the items in the cart.",async({page})=>{
await page.goto("http://localhost:5173/") ;
await page.pause();

  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByText('Subtotal').click();
  await page.getByText('Discount').click();
  await page.getByText('Total', { exact: true }).click();



});

test(`When the cart is empty, the page shows "Your cart is empty"`,async({page})=>{
    await page.goto("http://localhost:5173/");
     await page.getByRole('heading', { name: 'Your Cart' }).click();
     await page.pause()
  await page.getByTestId('empty-cart');
  await page.getByTestId('subtotal')
  await page.getByTestId('discount')
  await page.getByTestId('total')
})

test("When an action fails, the error message from the API is shown on the page.",async({page})=>{
    await page.goto("http://localhost:5173/");
    await page.pause();

  await page.getByRole('spinbutton', { name: 'Quantity for Blender' }).fill('5');

  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await expect(page.getByTestId('error-message')).toBeVisible();

  await page.getByRole('spinbutton', { name: 'Quantity for Chopper' }).fill('5');
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click();

  await page.getByRole('spinbutton', { name: 'Quantity for Kettle' }).fill('5');

  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();
    await expect(page.getByTestId('error-message')).toBeVisible();

})

