## P2P Ephemeral CLI Chat

Serverless, peer-to-peer command-line chat built on the **Pear** stack. Uses a Distributed Hash Table (DHT) for discovery and **Noise Protocol** for encryption. No message history is saved to disk.

---

## Prerequisites

- **Node.js**
- **Pear CLI**: `npm install -g pear`

---

# P2P Ephemeral CLI Chat

A serverless, peer-to-peer command-line chat application built on the **Pear** stack. It uses a Distributed Hash Table (DHT) for peer discovery and the **Noise Protocol** for end-to-end encryption. No message history is saved to disk.

---

## Prerequisites

- **Node.js**
- **Pear CLI**: `npm install -g pear`

---

## Installation (Developer)

```bash
npm install
```

---

## How to Run

### Standard Mode

Connects using a default topic:

```bash
pear run --dev .
```

### Private Room

Connects using a specific 32-byte hex key:

```bash
pear run --dev . <HEX_KEY>
```

---

## Staging and Sharing (P2P Distribution)

To share the app with others without sending source files:

1. **Initialize identity**:

   ```bash
   pear touch
   ```

2. **Set configuration**:

   ```bash
   npm pkg set pear.name="my-chat-app"
   npm pkg set pear.channel="dev"
   ```

3. **Stage files**:

   ```bash
   pear stage dev

   ```

4. **Seed the network**:
   ```bash
   pear seed dev
   ```

````

5. **Run from link**:
   On the second device, run:
   ```bash
   pear run pear://<YOUR_STAGED_LINK>

````

---

## Architecture

- **Hyperswarm**: Locates peers via the DHT using obfuscated Discovery Keys.
- **UDP Hole Punching**: Establishes direct P2P connections through firewalls/NATs.
- **Noise Protocol**: Encrypts all traffic using session-based ephemeral keys.
- **Zero Persistence**: All message data resides in RAM; nothing is written to local storage.

---

## Security

- **Encryption**: All connections are end-to-end encrypted.
- **Discovery**: You are only findable by those who possess your 32-byte Topic Key.
- **Authentication**: This version is anonymous. For restricted access, implement a Public Key whitelist in the connection handler.
