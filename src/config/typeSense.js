import Typesense from "typesense";

const TypesenseClient = new Typesense.Client({
  nodes: [
    { host: process.env.TYPESENSE_HOST, port: 443, protocol: "https" },
  ],
  apiKey: process.env.TYPESENSE_PUBLIC_SEARCH_KEY,
  connectionTimeoutSeconds: 10,
  numRetries: 2,
  retryIntervalSeconds: 0.5
});

export default TypesenseClient;