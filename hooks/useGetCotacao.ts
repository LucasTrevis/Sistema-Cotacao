import { api } from "@/services/api";
import axios from "axios";
import { useState, useCallback } from "react";

interface useGetCotacao {
    cotacao: Cotacao[] | undefined
    loading: boolean
    error: string | null
    fetchCotacao: () => Promise<void>
}

export function useGetCotacao(): useGetCotacao {
    const [cotacao, setCotacao] = useState<Cotacao[]>();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCotacao = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await api.get("/v1/cotacoes");
            setCotacao(response.data);
        } catch (err: unknown) {
            const errorMessage = axios.isAxiosError(err) && err.response?.data?.error
                ? err.response.data.error
                : "Erro desconhecido";
            console.error("Erro ao buscar cotacão:", errorMessage);
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    return { cotacao, loading, error, fetchCotacao };
}