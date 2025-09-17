const express = require('express');
const app = express();
const port = 3000;
// cai dat body-parser
const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// controller cho route /detail/courses 

app.get('/detail/courses', (req, res) => {
    const {name  , page  } = req.query;
  res.json(`Course Name: ${name}, Page: ${page}`);
});

app.post('/create', (req, res) => {
    const {user, password} = req.body;  
  res.json(`User: ${user}, Password: ${password}`);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}/`);
});
