let express = require('express');
let app = express();
let cors = require('cors');

let port = 5000;

// ROUTERS
app.set('json spaces', 2);
let usersRouter = require('./routers/users.js');

// CORS
app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

// APIS
app.use('/users', usersRouter);

// SERVER LISTENING
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
});