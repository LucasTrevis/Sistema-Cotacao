
type PageBuilderProps = {
    children: React.ReactNode
}

export default function PageBuilder({ children }: PageBuilderProps) {
    return (
        <>
            <header className="flex bg-linear-to-br from-slate-600 to-slate-900 items-center justify-center align-top h-16 text-white">
                <p className="text-lg">
                    Cotação Atual
                </p>
            </header>
            <main>
                {children}
            </main>
        </>
    )
}