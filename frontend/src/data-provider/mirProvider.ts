// frontend/src/data-provider/mirProvider.ts
import { DataProvider } from "@refinedev/core";
import axios from "axios";

// Die URL deines webOwie-Backends (MIR-Kernel)
const API_URL = import.meta.env.VITE_MIR_API_URL || "https://api.webowie.pro/v1";

const axiosInstance = axios.create();

// Interceptor für automatische Token-Injektion (Sicherheit & Ghost-Mode)
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("webowie_auth_token");
    const ghostToken = localStorage.getItem("ghost_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Wenn ein Ghost-Token existiert, schalten wir die Mandanten-Ebene um
    if (ghostToken) {
        config.headers["X-Impersonate-Tenant"] = ghostToken;
    }
    
    return config;
});

export const mirProvider: DataProvider = {
    // Holt Listen (z.B. alle Leads, alle Rechnungen)
    getList: async ({ resource, pagination, sorters, filters }) => {
        const url = `${API_URL}/${resource}`;
        const { data } = await axiosInstance.get(url);
        return { data, total: data.length };
    },

    // Holt ein einzelnes Objekt (z.B. spezifischer Kunde)
    getOne: async ({ resource, id }) => {
        const url = `${API_URL}/${resource}/${id}`;
        const { data } = await axiosInstance.get(url);
        return { data };
    },

    // Erstellt neue Daten (z.B. neuen Blog-Post in Chronos)
    create: async ({ resource, variables }) => {
        const url = `${API_URL}/${resource}`;
        const { data } = await axiosInstance.post(url, variables);
        return { data };
    },

    // Aktualisiert Daten (z.B. Lagerbestand in Nexus)
    update: async ({ resource, id, variables }) => {
        const url = `${API_URL}/${resource}/${id}`;
        const { data } = await axiosInstance.patch(url, variables);
        return { data };
    },

    deleteOne: async ({ resource, id }) => {
        const url = `${API_URL}/${resource}/${id}`;
        const { data } = await axiosInstance.delete(url);
        return { data };
    },

    getApiUrl: () => API_URL,
};