# Node Net Chat

A real-time chat application I am building for fun using Node.js and raw TCP sockets for network communication.

## Overview

Node Net Chat is a lightweight multi-client chat application that demonstrates network programming fundamentals using Node.js's built-in `net` module. It provides a command-line interface for users to connect to a central server and communicate with multiple clients simultaneously.

## Features

- **Multi-client Support**: Server manages multiple concurrent client connections
- **Unique Client Identification**: Each connected client receives a unique ID assigned by the server
- **Real-time Messaging**: Messages are instantly broadcast to all connected clients
- **Interactive CLI**: Uses readline for user-friendly command-line message input
- **Graceful Disconnection**: Clients can disconnect cleanly, and other clients are notified
- **Custom Protocol**: Uses JSON-based message format with length-prefixed encoding for reliable data transmission

## Project Structure

```
node-net-chat/
├── client/
│   └── client.ts          # TCP client implementation
├── server/
│   └── server.ts          # TCP server implementation
├── utils/
│   └── index.ts           # Socket utilities (send/receive)
├── package.json
├── tsconfig.json
└── Readme.md
```

## Architecture

### Server (`server/server.ts`)

- Listens on port 4000
- Maintains a list of connected clients with their socket connections and IDs
- Assigns unique numeric IDs to each connected client
- Broadcasts incoming messages from clients to all other connected clients
- Handles client disconnections and notifies remaining clients

### Client (`client/client.ts`)

- Connects to the server on localhost:4000
- Receives an ID from the server on connection
- Provides an interactive prompt for users to enter messages
- Displays incoming messages from other clients in real-time
- Supports `:wq` command to exit and close the connection

### Utilities (`utils/index.ts`)

- **`getSocketData()`**: Receives and parses length-prefixed JSON messages from sockets
- **`sendSocketData()`**: Sends length-prefixed JSON messages to sockets
- Implements a custom protocol that prefixes messages with their length in the format `[length]data`

## Usage

### Prerequisites

- Node.js (with TypeScript support)
- Dependencies: `@types/node` (for TypeScript type definitions)

### Running the Application

1. **Start the Server**

    ```bash
    npx ts-node server/server.ts
    ```

    Expected output: `Server is listening`

2. **Start Client(s)** (in separate terminal windows)

    ```bash
    npx ts-node client/client.ts
    ```

    Expected output: `connected with ID: [unique-id]`

3. **Send Messages**
    - Type your message and press Enter
    - Messages will appear on all other connected clients
    - Type `:wq` to disconnect

## Message Protocol

Messages are transmitted using a custom length-prefixed format:

```
[LENGTH]{"type":"...","sender":"...","data":"..."}
```

**Types:**

- `id`: Server assigns a unique ID to the client
- `message`: Chat message from a client to others

## Technical Details

- **Language**: TypeScript
- **Transport**: TCP (raw sockets using Node.js `net` module)
- **Serialization**: JSON
- **Port**: 4000 (configurable in code)
- **Message Encoding**: UTF-8 with length-prefix protocol

## Example Flow

1. Client A connects → Server assigns ID: 0
2. Client B connects → Server assigns ID: 1
3. Client A sends "Hello" → Server broadcasts to Client B
4. Client B sees: "Client 0 said: Hello"
5. Client B sends "Hi!" → Server broadcasts to Client A
6. Client A sees: "Client 1 said: Hi!"
