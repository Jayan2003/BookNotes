import express from "express";
import pg from "pg";
import axios from "axios";

const app = express();
const port = 3000;

// Middleware setup
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");

// Database configuration
const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "booknotes",
    password: "1207", 
    port: 5432,
});

// A self-invoking async function to handle server startup and database connection
(async () => {
    try {
        await db.connect();
        console.log("Database connection successful!");

        // GET route to display all books, with sorting functionality
        app.get("/", async (req, res) => {
            let query = "SELECT * FROM books";
            const sortBy = req.query.sort;
        
            try {
                if (sortBy === "recency") {
                    query += " ORDER BY read_date DESC";
                } else if (sortBy === "rating") {
                    query += " ORDER BY rating DESC";
                } else {
                    query += " ORDER BY id DESC"; // Default sort
                }
        
                const result = await db.query(query);
                res.render("index.ejs", { books: result.rows });
            } catch (err) {
                console.error("Error fetching books:", err);
                res.status(500).send("Server Error");
            }
        });
        
        // GET route for the "add new book" page
        app.get("/add", (req, res) => {
            res.render("add.ejs");
        });
        
        // GET route for the "edit book" page
        app.get("/edit/:id", async (req, res) => {
            const bookId = req.params.id;
            try {
                const result = await db.query("SELECT * FROM books WHERE id = $1", [bookId]);
                if (result.rows.length > 0) {
                    res.render("edit.ejs", { book: result.rows[0] });
                } else {
                    res.status(404).send("Book not found.");
                }
            } catch (err) {
                console.error("Error fetching book for edit:", err);
                res.status(500).send("Server Error");
            }
        });
        
        // POST route to add a new book (CREATE)
        app.post("/add", async (req, res) => {
            const { title, author, notes, rating, read_date } = req.body;
            let cover_url = null;
        
            try {
                const searchResponse = await axios.get(`https://openlibrary.org/search.json?q=${encodeURIComponent(title)}&author=${encodeURIComponent(author)}`);
                const bookData = searchResponse.data.docs[0];
                if (bookData && bookData.cover_i) {
                    cover_url = `https://covers.openlibrary.org/b/id/${bookData.cover_i}-M.jpg`;
                }
        
                await db.query(
                    "INSERT INTO books (title, author, notes, rating, read_date, cover_url) VALUES ($1, $2, $3, $4, $5, $6)",
                    [title, author, notes, rating, read_date, cover_url]
                );
                res.redirect("/");
            } catch (err) {
                console.error("Error adding book:", err);
                res.status(500).send("Error adding book. Please try again.");
            }
        });
        
        // POST route to update a book (UPDATE)
        app.post("/edit/:id", async (req, res) => {
            const bookId = req.params.id;
            const { title, author, notes, rating, read_date, cover_url } = req.body;
            try {
                await db.query(
                    "UPDATE books SET title = $1, author = $2, notes = $3, rating = $4, read_date = $5, cover_url = $6 WHERE id = $7",
                    [title, author, notes, rating, read_date, cover_url, bookId]
                );
                res.redirect("/");
            } catch (err) {
                console.error("Error updating book:", err);
                res.status(500).send("Error updating book. Please try again.");
            }
        });
        
        // POST route to delete a book (DELETE)
        app.post("/delete/:id", async (req, res) => {
            const bookId = req.params.id;
            try {
                await db.query("DELETE FROM books WHERE id = $1", [bookId]);
                res.redirect("/");
            } catch (err) {
                console.error("Error deleting book:", err);
                res.status(500).send("Error deleting book. Please try again.");
            }
        });

        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });

    } catch (err) {
        console.error("Failed to connect to the database:", err);
    }
})();
