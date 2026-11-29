# API Testing — Postman & Newman

A runnable API testing example built with **Postman** and **Newman** against [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public fake REST API designed for testing and prototyping.

## Coverage

The collection contains 7 requests:

| Method | Scenario | Main checks |
|---|---|---|
| GET | Retrieve one post | HTTP 200, JSON content, response schema, ID |
| GET | Filter posts by user | HTTP 200, array response, every item matches the filter |
| POST | Create a post | HTTP 201, submitted fields, generated ID |
| PUT | Replace a post | HTTP 200, complete resource values |
| PATCH | Update a field | HTTP 200, updated field and resource ID |
| DELETE | Delete a post | HTTP 200, JSON response |
| GET | Unknown endpoint | HTTP 404 |

## Files

- `postman/JSONPlaceholder.collection.json` — requests and automated assertions
- `postman/JSONPlaceholder.environment.json` — base URL environment

## Run in Postman

1. Import the collection JSON.
2. Import the environment JSON.
3. Select **JSONPlaceholder QA Environment**.
4. Run the collection.

## Run with Newman

Install Newman:

```bash
npm install --global newman
```

Run the collection:

```bash
newman run api-testing/postman/JSONPlaceholder.collection.json \
  --environment api-testing/postman/JSONPlaceholder.environment.json
```

Generate a JUnit report:

```bash
mkdir -p reports
newman run api-testing/postman/JSONPlaceholder.collection.json \
  --environment api-testing/postman/JSONPlaceholder.environment.json \
  --reporters cli,junit \
  --reporter-junit-export reports/newman.xml
```

## CI

GitHub Actions runs the collection with Newman on pushes and pull requests. The workflow uploads a JUnit report as an artifact.

## Test environment note

JSONPlaceholder is a fake API. POST, PUT, PATCH, and DELETE requests simulate write operations and do not persist changes to a production database. Do not replace the base URL with a real service without reviewing authorization, test data, and side effects first.
