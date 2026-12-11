# Connectly

Connectly is a social networking web application currently under development.

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Socket.IO

## Project Structure

```text
Connectly/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express backend
├── package.json     # Root scripts and dependencies
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Connectly
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the application

From the root directory, run:

```bash
npm run both
```

This command starts both the frontend and backend concurrently.

## Environment Variables

Create a `.env` file in the server directory and configure the required environment variables.

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Do not commit your `.env` file or expose your secret keys.

## Project Status

Connectly is currently under development. The README will be updated as the project evolves.