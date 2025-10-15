# Elec'trove - Premium Home Appliances

A sophisticated and visually stunning e-commerce application for selling small household appliances. Elec'trove is a modern e-commerce platform specializing in the sale of small household appliances. The application provides a seamless and delightful shopping experience, featuring a beautiful product showcase, intuitive filtering, and a clean, minimalist design.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/willidanbele-lang/generated-app-20251015-085647)

## ✨ Key Features

*   **Modern & Clean UI:** A minimalist design with a focus on product imagery and user experience.
*   **Dynamic Product Grid:** A responsive grid showcasing all available appliances.
*   **Advanced Filtering:** Filter products by category, price range, brand, and color.
*   **Real-time Updates:** The product grid updates instantly as filters are applied.
*   **Client-Side State Management:** Fast and responsive state management using Zustand for filters and cart.
*   **Responsive Perfection:** Flawless layout and user experience across all devices, from mobile to desktop.
*   **Slide-out Cart:** A non-intrusive cart sheet for easy access to selected items.

## 🛠️ Technology Stack

*   **Frontend:**
    *   **Framework:** React (Vite)
    *   **Styling:** Tailwind CSS
    *   **UI Components:** shadcn/ui
    *   **State Management:** Zustand
    *   **Animations:** Framer Motion
    *   **Icons:** Lucide React
    *   **Routing:** React Router
*   **Backend:**
    *   **Runtime:** Cloudflare Workers
    *   **Framework:** Hono
    *   **Storage:** Cloudflare Durable Objects
*   **Language:** TypeScript

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   [Bun](https://bun.sh/) installed on your machine.
*   [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) for interacting with the Cloudflare platform.

### Installation & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd electrotrove_ecommerce
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Run the development server:**
    This command starts the Vite frontend development server and the Wrangler server for the backend worker simultaneously.
    ```bash
    bun dev
    ```

The application will be available at `http://localhost:3000`.

## 📁 Project Structure

The codebase is organized into three main directories:

*   `src/`: Contains the entire React frontend application, including pages, components, hooks, and utility functions.
*   `worker/`: Contains the Hono backend application that runs on Cloudflare Workers, including routes and Durable Object entity definitions.
*   `shared/`: Contains shared code, primarily TypeScript types, used by both the frontend and the backend to ensure type safety.

## 💻 Development

*   **Frontend:** All frontend code resides in the `src` directory. Components are built using shadcn/ui and styled with Tailwind CSS. Global state is managed with Zustand stores located in `src/hooks/`.
*   **Backend:** The backend is a Cloudflare Worker defined in `worker/`. API routes are created using Hono. Business logic and data persistence are handled by entities that interface with a global Durable Object.
*   **Shared Types:** To maintain consistency between the client and server, define all shared data structures in `shared/types.ts`.

## ☁️ Deployment

This project is designed for seamless deployment to the Cloudflare network.

1.  **Login to Wrangler:**
    If you haven't already, authenticate Wrangler with your Cloudflare account.
    ```bash
    wrangler login
    ```

2.  **Build and Deploy:**
    The `deploy` script in `package.json` handles building the Vite application and deploying the worker to your Cloudflare account.
    ```bash
    bun deploy
    ```

After deployment, Wrangler will provide you with the URL to your live application.

Alternatively, you can deploy directly from your GitHub repository using the button below.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/willidanbele-lang/generated-app-20251015-085647)