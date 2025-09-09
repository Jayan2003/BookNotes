# Book Notes Capstone Project

This is a full-stack web application for tracking books you've read, saving your personal notes, and rating them. It's built with Node.js, Express, and a PostgreSQL database.

## Features

-   **Add New Books:** Easily add a book by providing its title, author, rating, and notes. The application automatically fetches the book's cover art using the Open Library API.

-   **View All Books:** See a clean, card-based view of all the books you've added.

-   **Sort Books:** Sort your books by recency of completion or by your personal rating.

-   **Edit & Delete:** Update book details or remove them from your collection.

## Technologies Used

### Backend

-   **Node.js & Express.js:** The core server-side framework.

-   **PostgreSQL:** A powerful relational database for storing all book data.

-   **`pg`:** The Node.js driver for PostgreSQL.

-   **`axios`:** A promise-based HTTP client for fetching book cover data from the Open Library API.

### Frontend

-   **EJS (Embedded JavaScript):** The templating engine used to generate the HTML pages on the server.

-   **HTML5 & CSS3:** For the structure and styling of the application.

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

You must have the following installed on your machine:

-   Node.js

-   PostgreSQL

### Installation

1.  **Clone the repository:**

    ```
    git clone <YOUR_GITHUB_REPOSITORY_URL>
    cd booknotes-capstone
    ```

2.  **Install dependencies:**

    ```
    npm install
    ```

3.  **Set up the PostgreSQL database:**

    -   Open your PostgreSQL client.

    -   Create a new database named `booknotes`.

    -   Create a `books` table by running the following SQL query:

        ```sql
        CREATE TABLE books (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          author VARCHAR(255) NOT NULL,
          notes TEXT,
          rating INTEGER,
          read_date DATE NOT NULL,
          cover_url VARCHAR(255)
        );
        ```

4.  **Update the database credentials:**

    -   Open `index.js`.

    -   On line 17, update the `password` to your PostgreSQL password.

5.  **Run the application:**

    ```
    npm start
    ```

    The application will now be running on `http://localhost:3000`.

## License

This project is licensed under the MIT License.
