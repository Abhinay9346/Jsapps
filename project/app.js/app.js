const express = require("express");
const app = express();

function hello(req, res) {
    res.send("Hello world !")
}

app.get("/",hello);
app.listen(3000);