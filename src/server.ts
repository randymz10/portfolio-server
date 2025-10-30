import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import "dotenv/config";

import type { emailBody } from "./interfaces.js";
import transporter from "./config/nodemailer.ts";

const PORT = process.env.PORT || 3000;

//App
const app = express();

// Middelwares
app.use(morgan("tiny"));
app.use(cors());
app.use(helmet());
app.use(express.json());

//Routes

app.post("/api/email/send", async (req: Request, res: Response) => {
  try {
    const body: emailBody = req.body;

    if (!body.name || !body.message || !body.email)
      return res.status(400).json({ error: "Missing required fields" });

    const message = `
    Name: ${body.name}
    Email: ${body.email} 
    Message: ${body.message}`;

    const { messageId } = await transporter.sendMail({
      to: process.env.EMAIL_RECEIVER,
      subject: "Message from portfolio",
      text: message,
    });

    if (!messageId) throw new Error("The email cannot be sended");

    return res.status(200).json({ message: "Email sended sucessfully" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ error: "An unexpected has been happen, please check the logs" });
  }
});

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
