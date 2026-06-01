import express from "express";

import routes from "./routes";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());
app.use("/api", routes);

app.listen(port, () => {
  console.log(`Express server listening on port ${port}`);
});
