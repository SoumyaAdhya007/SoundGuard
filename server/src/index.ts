import http from "http";
import app from "./app";
function main() {
  const server = http.createServer(app);

  server.listen(8080, () => {
    console.log(`Server is running on 8080`);
  });
}

main();
