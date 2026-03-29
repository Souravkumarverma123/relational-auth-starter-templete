import http from "node:http";

async function main() {
  const server = http.createServer();
  const PORT: number = 8000;

  try {
    server.listen(PORT, () => {
        console.log(`server is running port: ${PORT}`);
    })
  } catch (error) {
    console.log(`Errors occurs while running the http server`);
    throw error;
  }
}
main()