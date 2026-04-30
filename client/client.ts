import net, { Socket } from "node:net";
import readline from "readline/promises";
import { getSocketData, sendSocketData } from "../utils";

const rl = readline.createInterface({
    output: process.stdout,
    input: process.stdin,
});

const messageServer = async () => {
    while (true) {
        const message = await rl.question("Enter your message: ");
        if (message)
            sendSocketData(socket, JSON.stringify({ id, data: message }));

        if (message === ":wq") {
            socket.end();
            break;
        }
    }
};

const socket = net.connect({ port: 4000 });
let id = "";

socket.on("connect", () => {
    getSocketData(socket, (data) => {
        const parsed = JSON.parse(data);
        if (parsed.type == "id") {
            id = parsed.data;
            console.log("\nconnected with ID: ", id, "\n");
            messageServer();
        }

        if (parsed.type === "message") {
            console.log(`\n${parsed.sender} said: `, parsed.data);
            //Use last input prompt
            process.stdout.write("Enter your message: ");
        }
    });
});

socket.on("close", () => {
    console.log("Connection ended");
    rl.close();
});
