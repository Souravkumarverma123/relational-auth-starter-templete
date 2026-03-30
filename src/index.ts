import {createServer} from "node:http";
import {createApplication} from './app'

async function main() {
  try {
    const server = createServer(createApplication());
    const PORT: number = 8000;

    server.listen(PORT, () => {
      console.log(`server is running at port: ${PORT}`);
    });
  } catch (error) {
    console.log(`failed to run the http server , some error occured`);
    throw error;
  }
}
main();
