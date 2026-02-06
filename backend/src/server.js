const http = require("http");
require("dotenv").config();

const app = require("./app");
const { initSocket } = require("./sockets/chat.socket");

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
