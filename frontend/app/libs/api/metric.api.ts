import apiInstance from "./instance";

export const getMetrics = (params = {}) =>
  apiInstance.get("/metrics", { params });

export const getFullMetrics = (params = {}) =>   apiInstance.get("/metrics/all", { params });

export const createMetric = (body: any) => apiInstance.post("/metrics", body);
