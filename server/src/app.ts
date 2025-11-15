import express, { Application, Request, Response } from "express";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req: Request, res: Response) => {
  try {
    res.status(200).json({ message: "Welcome to the server." });
  } catch (error) {
    res.status(500).json({ message: "Internal server error." });
    console.error(error);
  }
});

export default app;
