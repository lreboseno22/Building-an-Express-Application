import express from 'express'
import globalErr from './middleware/globalErrHandling.mjs';
import logReq from './middleware/loggingRequest.mjs';
import userRoutes from './routes/userRoutes.mjs'
import fs from 'fs'

//Setup
const app = express();
const PORT = 3000;

// Template engine definition
app.engine('custom', (filePath, options, callback) => {
    fs.readFile(filePath, (err, content) => {
        if(err) return callback(err);

        const rendered = content
        .toString()
        .replaceAll('#title#', options.title)
        .replace('#content#', options.content);
        return callback(null, rendered);
    });
})

app.set('views', './views');
app.set('view engine', 'custom');

let users = [];

// Middleware
app.use(express.json());
app.use(logReq);

// Routes
app.use('/', userRoutes(users));
app.get('/home', (req, res) => {
    const userList = users.map(u => `<li>${u.name}</li>`).join("");

    let option = {
        title: "Users",
        content: userList
    }

    res.render("home", option);
})

// Error Handling
app.use(globalErr);

app.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`);
})