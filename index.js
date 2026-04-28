import express from 'express';
import connectDB from './config/db.js';
import authorRoutes from './routes/authorRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import attendantRoutes from './routes/attendantRoutes.js';
import dotenv from 'dotenv';

const app = express();
const PORT = process.env.PORT
connectDB();

app.use(express.json());
app.use('/authors', authorRoutes);
app.use('/books', bookRoutes);
app.use('/students', studentRoutes);
app.use('/attendants', attendantRoutes);
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found"
    })
})

// app.get('/', (req, res) => {
//     res.send("Hello from the terminal");
// })

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})

