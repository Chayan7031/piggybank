# Stellar Piggybank: Secure Decentralized Savings Vault 🔒

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg) ![Network: Testnet](https://img.shields.io/badge/Stellar-Testnet-blue.svg) ![Build: Passing](https://img.shields.io/badge/Build-Passing-brightgreen.svg)

A premium, decentralized savings application built on the **Stellar Soroban** blockchain. Users can securely lock their XLM assets in a "Piggybank" with a custom-defined unlock time, ensuring disciplined savings and on-chain security.

## 🏆 Project Mission

The **Stellar Piggybank** aims to provide a high-fidelity, user-friendly interface for asset locking on the Soroban network. By combining the security of smart contracts with a stunning fintech dashboard, it empowers users to manage their long-term savings with confidence and precision.

---

## 🚀 Deployment Details

*   **Contract ID / Address:** `CAFGWGIKWQNCLEMJPJ2FD44QYR7E3TCDBX63J6NQKXOKXNE7TKJK7JKS`
*   **Network:** Stellar Testnet
*   **WASM Hash:** `65721a29ed77f73588a10f302c137f39954c1bcdf836dd93c02afb03c202a0e0`

### Dashboard Preview

![Dashboard Preview](./frontend/src/assets/dashboard.png)

### On-Chain Verification

![On-Chain Verification](./frontend/src/assets/labStellar.png)

---

## ✨ Features

*   **⚡ Premium Dashboard Console**: A dedicated savings environment with live balance tracking and lock status.
*   **🛡️ On-Chain Asset Locking**: Securely lock assets on-chain until the target condition is met.
*   **📊 Dynamic Savings Dashboard**: Track your total locked value, asset diversification, and next unlock event.
*   **💎 Premium Aesthetics**: A high-energy fintech UI built with React, Vite, and modern CSS.
*   **🔐 Stellar Wallet Integration**: Securely join rushes, stake XLM, and broadcast solutions via the Stellar network.

---

## 🏗️ Project Architecture

The project is divided into two main components:

1.  **🚀 Smart Contract (`/contracts/piggybank`)**: Written in Rust using the Soroban SDK (v25). It handles secure asset locking and scheduled releases for competitive rewards.
2.  **🎨 Frontend (`/frontend`)**: A high-performance React + Vite application that interacts with the deployed contract on the Stellar Testnet.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Blockchain** | Stellar Soroban |
| **Smart Contract** | Rust (Soroban SDK v25) |
| **Frontend** | React + Vite |
| **Styling** | Vanilla CSS + Framer Motion |
| **Wallet** | Freighter Extension |

---

## 📜 Smart Contract Interface

The core logic is handled by the `piggybank` contract, which supports the following operations for secure savings:

*   **`init`**: Sets up a new Piggybank with a designated beneficiary, token asset, and lock time.
*   **`deposit`**: Funds the piggybank to lock assets on-chain.
*   **`withdraw`**: Releases the savings once the lock period has passed.

---

## 🚀 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18+)
*   [Rust](https://www.rust-lang.org/) (v1.80+)
*   [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
*   [Freighter Wallet Extension](https://www.freighter.app/)

### 1. Smart Contract (Phase A)

1.  **Build**:
    ```bash
    stellar contract build
    ```
2.  **Run Unit Tests**:
    ```bash
    cargo test
    ```
3.  **Deploy**:
    ```bash
    stellar contract deploy --wasm target/wasm32v1-none/release/piggybank.wasm --source deployer --network testnet
    ```

### 2. Frontend Application (Phase B)

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173`.

---
Built with 🧡 on **Stellar Soroban**.
