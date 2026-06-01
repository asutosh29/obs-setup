import client from "prom-client"

const collectDefaultMetrics = client.collectDefaultMetrics;


export const startDefaultMetricCollection = () => {
    collectDefaultMetrics({
    register: client.register,
});
}

export const getMetrics = async () => {
    const metrics = await client.register.metrics();
    return metrics;
}

export const getContentType = () => {
    return client.register.contentType;
}
