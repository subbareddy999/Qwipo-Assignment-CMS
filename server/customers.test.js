const request = require('supertest');
const app = require('./server');
const db = require('./database');

beforeAll((done) => {
  db.serialize(() => {
    db.run('DELETE FROM addresses');
    db.run('DELETE FROM customers', done);
  });
});

describe('Customer API', () => {
  let createdCustomerId;

  it('should return an empty array of customers initially', async () => {
    const res = await request(app).get('/api/customers');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toEqual([]);
  });

  it('should create a new customer', async () => {
    const newCustomer = {
      first_name: 'Test',
      last_name: 'User',
      phone_number: '1234567890'
    };
    const res = await request(app)
      .post('/api/customers')
      .send(newCustomer);

    expect(res.statusCode).toEqual(201);
    expect(res.body.data.first_name).toBe(newCustomer.first_name);
    expect(res.body.data.id).toBeDefined();
    createdCustomerId = res.body.data.id;
  });

  it('should retrieve the newly created customer', async () => {
    const res = await request(app).get(`/api/customers/${createdCustomerId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.first_name).toBe('Test');
    expect(res.body.data.addresses).toEqual([]);
  });

  it('should not allow creating a customer with a duplicate phone number', async () => {
    const duplicateCustomer = {
      first_name: 'Another',
      last_name: 'User',
      phone_number: '1234567890'
    };
    const res = await request(app)
      .post('/api/customers')
      .send(duplicateCustomer);

    expect(res.statusCode).toEqual(409);
    expect(res.body.error).toBe('Phone number already exists.');
  });

  it('should delete the created customer', async () => {
    const res = await request(app).delete(`/api/customers/${createdCustomerId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toContain('deleted successfully');
  });
});
