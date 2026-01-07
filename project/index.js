const express = require("express");
const app = express();

function hello(req, res) {
    res.send("Hello World");
}

function helloName(req, res) {
    const name = req.params.name;
    res.send("Hello " + name);
}

app.get("/", hello);
app.get("/greet/:name", helloName);

app.listen(3000);
