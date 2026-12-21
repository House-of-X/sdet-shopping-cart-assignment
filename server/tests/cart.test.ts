import request from 'supertest';
import {app} from '../src/app'
import { error } from 'console';
// import {cart} from '../src/cart';

describe('Business Rules', () => {
    // Rule 1- quantity must be a whole number from 1 to 5. Anything else returns 400.
    test('Rule No-1 -> Invalid Quantity',
    async() => {
        const qunt = [0, -1, 1.5, 2.5, 3.5, null];
        for (const q of qunt){
            const res = await request(app).post('/api/cart/items').send({productId: 1, q});
            expect(res.status).toBe(400);
        }
    })

    //Rule 2-> Adding a product that is already in the cart increases its quantity. It does not create a second line.

    //Rule 3-> The quantity of one product in the cart can never be more than 5. Going over returns 400.
    test('Rule 3-> Reject One Product Morethan 5', async () => {
        const res = await request(app).post('/api/cart/items').send({productId: 1, quantity: 6});
        
        expect(res.status).toBe(400);
    })

    // Rule 4- The quantity of one product in the cart can never be more than its stock. Going over returns 400 with the error "Not enough stock".
    test('Rule  4-> Quantity should not be exceed more than Stock', async () =>{
        await request(app).post('/api/cart/items').send({productId: 3, quantity: 1});
        const res = await request(app).post('/api/cart/items').send({productId: 3, quantity: 1});

        expect(res.status).toBe(400);
        expect(res.body).toEqual({error:"Not Enough Stock"});
    })

    //Rule 5-> A product with stock 0 cannot be added. This returns 400 with the error "Out of stock".
    test ('Rule5-> Out of Stock Product', async () => {
        const res =  await request(app).post('/api/cart/items').send({productId: 4, quantity: 1});

        expect(res.status).toBe(400);
        expect(res.body).toEqual({error: "Out of Stock"});
    })


    //Rule 6-> A productId that does not exist returns 404.
    test('Rule 6-> Non Exist Product', async () => {
        const res  = await request(app).post('/api/cart/items').send({productId: 999, quantity: 1});

        expect(res.status).toBe(404);
    })

    //Rule 7-> Adding to the cart does not change the product's stock.
    test('Rule  7-> Stock should not be change', async () => {
        await request(app).post('/api/cart/items').send({productId: 2, quantity: 1});

        const res = await request(app).get('/api/products');

        expect(res.body[1].stock).toBe(5);
    })

    //Rule 8-> Removing an item takes it out of the cart and returns the updated cart.
    test('Rule 8-> Remove Cart items',  async  () =>{
        const addedItem = await request(app).post('/api/cart/items').send({productId: 2, quantity: 1});

        //extract item id from current request
        const itemId = addedItem.body.items[0].id; //check it is correct or not

        const res = await request(app).delete(`/api/cart/items/${itemId}`);
        
        expect(res.status).toBe(200);

    })

    //  Rule 9-> Removing an item id that is not in the cart returns 404.

    test('Rule 9-> Remove Non Existing Items from the card', async () => {
        const res = await request(app).delete('/api/cart/items/999');

        expect(res.status).toBe(404);
    })

    // Rule 14-> An empty cart has subtotal, discount and total of 0.
    test('Rule 14-> Cart Should be initially empty', async() => {
        const res = await request(app).get('/api/cart');

        expect(res.status).toBe(200);
        expect(res.body).toEqual({
            items: [],
            subtotal: 0,
            discount: 0,
            total: 0
        })
    })

    //Rule 12-> If the subtotal is ₹10,000 or more, a 10% discount is applied. Otherwise the discount is 0.
    test('Rule 12-> Apply 10% discount above  Rs. 10000', async () => {

        const res = await request(app).post('/api/cart/items').send({productId: 1, quantity: 3});

        expect(res.body.subtotal).toBe(15000);
        expect(res.body.discount).toBe(1500);
        expect(res.body.total).toBe(13500);
    })

})

















