# Portfolio Server

A lightweight Node.js/Express backend server for handling portfolio website contact form submissions via email.

## Features

- Single REST API endpoint for contact form submissions
- Email forwarding using Nodemailer with Gmail SMTP
- Security middleware (Helmet, CORS)
- Request logging with Morgan
- TypeScript with strict type checking
- Hot reload development environment

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Gmail account for SMTP (or other SMTP service)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
PORT=3000
```

**Note**: For Gmail, you'll need to generate an [App Password](https://support.google.com/accounts/answer/185833) rather than using your regular password.

## Usage

### Development
Start the development server with hot reload:
```bash
npm run dev
```

### Production
Build and start the production server:
```bash
npm run build
npm start
```

### Linting
Check code quality:
```bash
npx eslint .
```

## API Endpoints

### Send Email
**POST** `/api/email/send`

Send a contact form submission via email.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Success Response:**
- **Code:** 200
- **Content:** `{ "message": "Email sended sucessfully" }`

**Error Responses:**
- **Code:** 400 - Missing required fields
- **Code:** 500 - Server error

## Project Structure

```
portfolio-server/
├── src/
│   ├── server.ts           # Main Express application
│   ├── interfaces.ts       # TypeScript type definitions
│   └── config/
│       └── nodemailer.ts   # Email transporter configuration
├── dist/                   # Compiled JavaScript (generated)
├── .env                    # Environment variables (not in git)
├── package.json
└── tsconfig.json
```

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express v5
- **Language:** TypeScript
- **Email:** Nodemailer
- **Security:** Helmet, CORS
- **Logging:** Morgan
- **Module System:** ES Modules

## Configuration

The server uses environment variables for configuration. Required variables:

- `SMTP_HOST` - SMTP server hostname
- `SMTP_PORT` - SMTP server port (usually 465 for secure)
- `SMTP_USER` - Email account username
- `SMTP_PASSWORD` - Email account password/app password
- `PORT` - Server port (optional, defaults to 3000)

## License

ISC
