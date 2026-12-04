# MakeupDB
Class Project 2 – Individiual Backend / REST Project

# Makeup Manager 

A RESTful backend API built with Node.js, Express, and SQLite for managing a makeup inventory. Users can create, view, search, update, and delete makeup items organized by brand, product name, and category.

## Technologies Used

- **Node.js** 
- **Express** 
- **SQLite/node:sqlite**
- **Thunder Client** 

## Database Used

SQLite (stored locally at './config/makeup.db')

### Database Structure / Main Data Model

**Table:** `makeup`

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY` | Auto-incrementing unique identifier |
| `brandName` | `TEXT` | `NOT NULL` | Name of the makeup brand (e.g., Fenty Beauty) |
| `productName` | `TEXT` | `NOT NULL` | Name of the product (e.g., Gloss Bomb) |
| `category` | `TEXT` | `NOT NULL` | Product category (e.g., Lip Gloss, Foundation) |

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/makeup` | Get all makeup items |
| `GET` | `/api/makeup?search=keyword` | Search makeup items by brand, product name, or category |
| `GET` | `/api/makeup/:id` | Get one makeup item by ID |
| `POST` | `/api/makeup` | Create a new makeup item |
| `PUT` | `/api/makeup/:id` | Update an existing makeup item |
| `DELETE` | `/api/makeup/:id` | Delete a makeup item |

## Instructions for Running the Project 
cd MakeupDB
npm install
node app.js

## How to Test the API
1. Create an item (POST http://localhost:3000/api/makeup)
Set Body to JSON:
JSON
{
  "brandName": "Fenty Beauty",
  "productName": "Gloss Bomb",
  "category": "Lip Gloss"
}
Expected response: 201 Created with the saved item including its generated id.

2. Get all items (GET http://localhost:3000/api/makeup)Expected response: 200 OK with an array of all makeup items.

3. Search items (GET http://localhost:3000/api/makeup?search=fenty) Expected response: 200 OK with items matching "fenty" in brand, product name, or category.

4. Get one item (GET http://localhost:3000/api/makeup/1) Expected response: 200 OK with item 1, or 404 Not Found if it does not exist.

5. Update an item (PUT http://localhost:3000/api/makeup/1)

6. Set Body to JSON with updated brandName, productName, and category.Expected response: 200 OK with the updated item.

7. Delete an item (DELETE http://localhost:3000/api/makeup/1)Expected response: 204 No Content.

## Challenges and Future Improvements
- A challenge I faced was with thunder client not working and producing 200 error codes, which were due to small syntax errors that were fixable by using classwork as reference. Future improvements would be to add a front end that connects to this database. 
