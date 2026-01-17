export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const USERNAME_KEY = "username";

export enum DATE_TIME_FORMAT {
    DATE_ONLY = "YYYY-MM-DD",
    DATE_TIME = "YYYY-MM-DD HH:mm:ss"
}

export const DEFAULT_PAGINATE = {
    page: 1,
    size: 10,
    total: 0
}
