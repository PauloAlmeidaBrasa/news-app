import axios from "axios";

const clients: Record<string, ReturnType<typeof axios.create>> = {};

export function getAxiosClient(service: string, baseURL: string) {
  console.log(`Creating axios client for service: ${service} with baseURL: ${baseURL}`);
  if (!clients[service]) {
    const instance = axios.create({
      baseURL,
      timeout: 5000,
    });

    instance.interceptors.request.use((config) => {
      config.headers["x-internal-token"] =
        process.env.INTERNAL_SECRET!;
      return config;
    });

    instance.interceptors.response.use(
      (res) => res,
      (error) => {
        const message =
          error.response?.data?.message ||
          error.message;
        return Promise.reject(
          new Error(`[${service}] ${message}`)
        );
      }
    );

    clients[service] = instance;
  }

  return clients[service];
}