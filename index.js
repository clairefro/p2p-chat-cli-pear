// 1. IMPORT MODULES
import Hyperswarm from "hyperswarm"; // The P2P networking engine
import crypto from "hypercore-crypto"; // Used for generating secure random keys
import b4a from "b4a"; // The "Buffer for All" utility to handle binary data
import readline from "bare-readline"; // Handles terminal input line-by-line
import tty from "bare-tty"; // Provides low-level access to the terminal (stdin/stdout)

// 2. INITIALIZE HYPERSWARM
// This creates the engine that will search the DHT for peers
const swarm = new Hyperswarm();

// 3. LIFECYCLE MANAGEMENT
// Pear.teardown ensures that when you close the app (Ctrl+C),
// the swarm cleanly disconnects from the network.
Pear.teardown(() => swarm.destroy());

// 4. TERMINAL INTERFACE SETUP
// We link the Readline interface to our terminal's Input (0) and Output (1)
const rl = readline.createInterface({
  input: new tty.ReadStream(0),
  output: new tty.WriteStream(1),
});

// 5. HANDLING CONNECTIONS
// This event triggers every time a peer (or your other tab) is found and connected
swarm.on("connection", (peer) => {
  // Show peer ID (remotePublicKey as hex)
  const peerId = b4a.toString(peer.remotePublicKey, "hex");
  console.log(`\n[System] A new peer has connected! Peer ID: ${peerId}`);

  // When this specific peer sends us data (bytes)...
  peer.on("data", (data) => {
    // ...convert those bytes back to a string and print them
    console.log(`\n[Peer]: ${data}`);
    rl.prompt(); // Keep the cursor ready for our next message
  });

  // Basic error handling for the socket connection
  peer.on("error", (e) => console.log(`Peer error: ${e}`));
});

// 6. HANDLING OUTGOING MESSAGES
// This triggers when YOU type something and hit 'Enter'
rl.on("line", (line) => {
  if (line.trim() === "/peers") {
    // List all connected peer IDs
    if (swarm.connections.length === 0) {
      console.log("[System] No peers connected.");
    } else {
      console.log("[System] Connected peers:");
      swarm.connections.forEach((peer, idx) => {
        const peerId = b4a.toString(peer.remotePublicKey, "hex");
        console.log(`  ${idx + 1}: ${peerId}`);
      });
    }
    rl.prompt();
    return;
  }
  // We loop through all current connections in our "swarm"
  for (const peer of swarm.connections) {
    // Write the text directly to the peer's socket
    peer.write(line);
  }
  rl.prompt(); // Clear the line for your next thought
});

// 7. THE "TOPIC" (ROOM ADDRESS)
// We check if you provided a hex key as an argument (e.g., pear run . <KEY>)
// If not, we use a default string of 'a's as a fallback.
const topic = Pear.config.args[0]
  ? b4a.from(Pear.config.args[0], "hex")
  : b4a.from("a".repeat(64), "hex");

// 8. JOIN THE NETWORK
// This tells the DHT to find other people looking for this specific 32-byte topic
const discovery = swarm.join(topic);

// 'discovery.flushed()' returns a promise that resolves when the
// initial DHT lookup is complete and we are "announced" to the network.
discovery.flushed().then(() => {
  console.log("--- EPHEMERAL CHAT ACTIVE ---");
  console.log("Your Topic Key:", b4a.toString(topic, "hex"));
  console.log("Type a message and hit Enter!");
  rl.prompt();
});
