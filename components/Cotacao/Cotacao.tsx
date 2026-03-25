"use client"

import { useGetCotacao } from "@/hooks/useGetCotacao"
import { useEffect } from "react"
import Table, { TableCell, TableHead, TableRow } from "../ui/Table"
import LoaderDefault from "../ui/Loader"




export default function Cotacao() {
    const { cotacao, loading, error, fetchCotacao } = useGetCotacao()

    useEffect(() => {
        fetchCotacao()
    }, [])

    if(loading){
        return (
        <LoaderDefault/>
        )
    }

    if(error){
        return(
            <>
            Erro ao buscar dados da API
            </>
        )
    }

    return (
        <>
            <main className="mt-4 p-4 rounded-2xl bg-gray-200 text-gray-900">
                <article>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>
                                    Moeda
                                </TableCell>
                                <TableCell>
                                    Nome
                                </TableCell>
                                <TableCell>
                                    Valor de Venda
                                </TableCell>
                                <TableCell>
                                    Valor de Compra
                                </TableCell>
                                <TableCell>
                                    Data de Atualização
                                </TableCell>
                                <TableCell>
                                    Fechamento Anterior
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        {cotacao?.map(item => (
                            <TableRow key={item.moeda}>
                                <TableCell>
                                    {item.moeda}
                                </TableCell>
                                <TableCell>
                                    {item.nome}
                                </TableCell>
                                <TableCell>
                                    {item.venda}
                                </TableCell>
                                <TableCell>
                                    {item.compra}
                                </TableCell>
                                <TableCell>
                                    {item.dataAtualizacao}
                                </TableCell>
                                <TableCell>
                                    {item.fechoAnterior}
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </article>
            </main>
        </>
    )
}

// "compra": 0,
// "venda": 0,
// "fechoAnterior": 0,
// "nome": "string",
// "moeda": "string",
// "dataAtualizacao": "string"