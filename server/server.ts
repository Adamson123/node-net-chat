import net, { Socket } from "node:net";
import { getSocketData, sendSocketData } from "../utils";

let sockets: { socket: Socket; id: string }[] = [];
let id = 0;

const sendMultipleSocketsData = (data: string, sender: string, id?: string) => {
    if (sockets.length) {
        sockets.forEach((soc) => {
            if (soc.id !== id)
                sendSocketData(
                    soc.socket,
                    JSON.stringify({ type: "message", data, sender }),
                );
        });
    }
};

const server = net.createServer((socket) => {
    //Message from client
    getSocketData(socket, (data) => {
        const parsed = JSON.parse(data);
        const { id, data: message } = parsed;
        console.log("message from socket with ID: " + id);
        sendMultipleSocketsData(message, `Client ${id}`, id);
    });

    socket.on("close", () => {
        const socket = sockets.find((soc) => soc.socket.closed);
        sockets = sockets.filter((soc) => !soc.socket.closed);

        sendMultipleSocketsData(
            `A client with id: ${socket?.id} is disconnected`,
            "server",
        );
    });

    // socket.end();
});

server.on("connection", (socket) => {
    sockets.push({ socket, id: id.toString() });

    console.log(
        `A client connected, We now have ${sockets.length} total connected clients`,
    );

    //Send Id to client
    sendSocketData(
        socket,
        JSON.stringify({ type: "id", data: id.toString(), sender: "server" }),
    );
    id++;
});

server.listen(4000, () => {
    console.log("Server is listening");
});
