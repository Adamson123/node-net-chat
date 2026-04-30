import { Socket } from "node:net";

export const getSocketData = (
    socket: Socket,
    callback: (data: string) => void,
) => {
    let isTargetLengthArrived = false;
    let targetLength = 0;
    let targetLengthAcc = "";
    let dataAcc = "";

    const handleDataAcc = (data: string) => {
        dataAcc += data;
        if (dataAcc.length >= targetLength) {
            const message = dataAcc.slice(0, targetLength);
            dataAcc = dataAcc.slice(targetLength);
            callback(message);
            isTargetLengthArrived = false;
            targetLength = 0;
        }
    };

    socket.on("data", (data) => {
        data = data.toString();

        if (!isTargetLengthArrived) {
            targetLengthAcc += data;
            const match = targetLengthAcc.match(/\[(\d+)\]/);
            if (match) {
                isTargetLengthArrived = true;
                targetLength = parseInt(match[1]);

                // Handle any leftover bytes after the closing bracket
                const headerEnd = (match.index || 0) + match[0].length;
                const leftover = targetLengthAcc.slice(headerEnd);
                targetLengthAcc = "";

                if (leftover.length > 0) {
                    // dataAcc += leftover;
                    // if (dataAcc.length >= targetLength) {
                    //     const message = dataAcc.slice(0, targetLength);
                    //     dataAcc = dataAcc.slice(targetLength);
                    //     callback(message);
                    //     isTargetLengthArrived = false;
                    //     targetLength = 0;
                    // }
                    handleDataAcc(leftover);
                }
            }
        } else {
            // dataAcc += data;
            // if (dataAcc.length >= targetLength) {
            //     const message = dataAcc.slice(0, targetLength);
            //     dataAcc = dataAcc.slice(targetLength);
            //     callback(message);
            //     isTargetLengthArrived = false;
            //     targetLength = 0;
            // }
            handleDataAcc(data);
        }
    });
};

export const sendSocketData = (socket: Socket, data: string) => {
    socket.write(`[${data.length}]${data}`);
};
