const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    // Sửa res.json thành res.send và bọc chữ trong thẻ <h1> hoặc <div>
    res.send("<h1>Đã kết nối thành công</h1>");
});

module.exports = app;