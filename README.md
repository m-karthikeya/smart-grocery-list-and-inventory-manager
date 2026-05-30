# Smart Grocery List And Inventory Manager

A Full Stack MERN application designed to track grocery inventory, monitor expiry dates, and automate shopping lists based on low-stock thresholds. Built to help households and small businesses manage their pantry efficiently and reduce food waste.

## Visual Showcase

Dashboard with low stock alerts and inventory data:
![Detailed Manager Dashboard](images/detailed_manager.png)

Empty state dashboard:
![Empty Manager Dashboard](images/empty_manager.png)

## Features

* Inventory Management: Full CRUD functionality for grocery items.
* Smart Alerts: Automated dashboard warnings for low-stock items based on user-defined minimum thresholds.
* Bulk CSV Import: Quickly populate the database with a pre-formatted CSV file of inventory items.
* Category Filtering: Organize items by categories like Dairy, Vegetables, Grains, and Snacks.
* Responsive UI: Clean, mobile-friendly interface built with Tailwind CSS.
* RESTful API: Custom backend logic to handle data processing and database interactions securely.

## Tech Stack

* Frontend: React.js, Vite, Tailwind CSS, Axios, React Router, Lucide React (Icons)
* Backend: Node.js, Express.js
* Database: MongoDB, Mongoose
* Authentication readiness: JWT, bcryptjs, custom Auth Middleware

## Folder Structure

```text
Smart-Grocery-List-And-Inventory-Manager/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── images/
│   ├── detailed_manager.png
│   └── empty_manager.png
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── itemRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── sample_inventory.csv
├── .gitignore
└── README.md

```

## Installation & Setup

1. Clone the repository

```bash
git clone [https://github.com/yourusername/smart-grocery-inventory.git](https://github.com/yourusername/smart-grocery-inventory.git)
cd smart-grocery-inventory

```

2. Setup the Backend

```bash
cd server
npm install

```

3. Configure Environment Variables
Create a `.env` file in the `server` directory and add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

```

4. Start the Backend Server

```bash
npm run dev

```

5. Setup the Frontend
Open a new terminal tab and navigate to the client directory:

```bash
cd client
npm install

```

6. Start the Frontend Application

```bash
npm run dev

```

## API Endpoints

* `GET /api/items` - Fetch all inventory items
* `POST /api/items` - Add a new single inventory item
* `POST /api/items/bulk` - Upload multiple items via CSV data array
* `PUT /api/items/:id` - Update the quantity of a specific item
* `DELETE /api/items/:id` - Remove an item from the database

## CSV Import Format

To use the bulk import feature, your CSV file must follow this exact header format (comma separated):
`name,category,quantity,unit,minStock,expiryDate`
