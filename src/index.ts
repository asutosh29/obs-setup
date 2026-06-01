import express from "express";

import routes from "./routes";
import { getContentType, getMetrics, startDefaultMetricCollection } from "./lib/metrics/prometheus";

const app = express();
const port = Number(process.env.PORT ?? 6767);

// Starts collecting the metrics from the server using prom-client's collectDefaultMetrics function
startDefaultMetricCollection();

app.use(express.json());
app.use("/api", routes);

app.route("/metrics").get(async (_req, res) => {
    res.set("Content-Type", getContentType());
    const metrics = await getMetrics();
    res.send(metrics);
});

app.listen(port, () => {
  console.log(`Express server listening on port ${port}`);
});
