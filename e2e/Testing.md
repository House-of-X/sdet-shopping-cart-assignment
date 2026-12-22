Shopping Cart Test Markdown 

How to run Test cases :
npx playwright test 

(for using the ui)
npx playwright test --headed 

Tested for : 
Frontend:
The page lists every product with its name, price and stock. => Tested using the product is listed on the dom or not 
In-stock products have a quantity box and an Add to Cart button. => the listed products having an input field for quantity tested using getByText and checked the add to cart button visibility 
Out-of-stock products show a disabled Out of Stock button instead. => The product listed with out of stocks cannot be visible or it is disabled so tested accordingly 
The cart section shows each item's name, quantity and line total, with a Remove button. => the cart shows the remove button and quantity selected 
The cart section shows the subtotal, discount and total, and these always match the items in the cart. => The cart is showing the exact value of the qunatity 
When the cart is empty, the page shows "Your cart is empty". => when there is no product inthe cart the page does expect a text with ypur cart is empty 
When an action fails, the error message from the API is shown on the page. => The page is expecting a baneer or alert after any action fails or any api fails 

Removing from the cart: 
Removing an item takes it out of the cart and returns the updated cart. => after removing any product from cart and then reload the page gets the expected cart 


Adding to the cart:
quantity must be a whole number from 1 to 5. Anything else returns 400 => the quantity is a whole number between 1 and 5 if we increase the quantity we get a alert for maximum quantity 
Adding a product that is already in the cart increases its quantity. It does not create a second line. => Adding  any product that is listed in the cart already actually gets into second line and does not show any error 
The quantity of one product in the cart can never be more than 5. Going over returns 400. => i tried adding more than 5 qunatity but its updated with second line and does not show any error 
The quantity of one product in the cart can never be more than its stock. Going over returns 400 with the error "Not enough stock" => i tried adding more than the stock items but it still get updated in the cart 
A product with stock 0 cannot be added. This returns 400 with the error "Out of stock" => i tried adding a cart with produt quantity as 0 but is still updated in the cell 
Adding to the cart does not change the product's stock=> the stock text is not dynamic it remains same after adding the product to the cart 


Test Passed for Frontend :

The page lists every product with its name, price and stock. 
In-stock products have a quantity box and an Add to Cart button.
Out-of-stock products show a disabled Out of Stock button instead.
The cart section shows each item's name, quantity and line total, with a Remove button.
The cart section shows the subtotal, discount and total, and these always match the items in the cart.
When the cart is empty, the page shows "Your cart is empty".
When an action fails, the error message from the API is shown on the page.

Test Passed for Removing from the cart:

Removing an item takes it out of the cart and returns the updated cart.
Removing an item id that is not in the cart returns 404.

Test for Adding to Cart:

quantity must be a whole number from 1 to 5. Anything else returns 400.


Observability :

Adding a product that is already in cart increases its quantity and it does create it in second line 
The quantity of one product in the cart can never be more than 5. Going over returns 400;
The quantity of one product in the cart can be more than its stock. Going over does not returns 400 with the error "Not enough stock"
A product with stock 0 can be added. This also does not returns 400 with the error "Out of stock".
Adding to the cart does not change the product's stock
Removing an item takes it out of the cart and returns the updated cart.
lineTotal = price × quantity.
subtotal = sum of all lineTotal values.
If the subtotal is ₹10,000 or more, a 10% discount is applied. Otherwise the discount is 0.
total = subtotal − discount.
An empty cart has subtotal, discount and total of 0.
