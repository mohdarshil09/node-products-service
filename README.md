# Node Products Service

Simple Node.js/Express service exposing:
- `GET /products` → returns a hardcoded list of products (id, name, price)
- `POST /cart` → accepts `{ "productId": number, "quantity": number }` and returns the total price

## Run

```bash
npm install
npm start
```

## Endpoints

**GET /products**
```json
[
  { "id": 1, "name": "Bottle", "price": 250 },
  { "id": 2, "name": "Bag", "price": 500 },
  { "id": 3, "name": "Notebook", "price": 120 }
]
```

**POST /cart**

Request:
```json
{ "productId": 1, "quantity": 2 }
```

Response:
```json
{
  "product": { "id": 1, "name": "Bottle", "price": 250 },
  "quantity": 2,
  "total": 500
}
```

## Notes
- Uses ES modules (`type: module`).
- CORS is enabled for convenience.
- No database; products are in-memory for this assignment.
