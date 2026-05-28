const app = require("./app");
const config = require("./src/config");
const PORT = config.app.port || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});
