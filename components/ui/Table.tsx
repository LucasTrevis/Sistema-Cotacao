import React, { createContext, useContext } from "react";

type TablesProps = {
    children: React.ReactNode;
    className?: string;
};

const TableHeadContext = createContext(false);

export default function Table({ children, className }: TablesProps) {
    const childArray = React.Children.toArray(children);
    const hasTbody = childArray.some((child) => React.isValidElement(child) && typeof child.type === "string" && child.type === "tbody");

    // If a <tbody> (or other table sections) already exists, render children as-is.
    // Otherwise, find any TableHead and wrap the remaining children in a <tbody>.
    if (hasTbody) {
        return (
            <div className={`w-full overflow-auto rounded-xl border border-slate-200 bg-white shadow-sm ${className ?? ""}`}>
                <table className="min-w-full divide-y divide-slate-200">
                    {childArray}
                </table>
            </div>
        );
    }

    const headElement = childArray.find((child) =>
        React.isValidElement(child) && (child.type === TableHead || (typeof child.type === "string" && child.type === "thead"))
    );

    const otherElements = childArray.filter((child) =>
        !(React.isValidElement(child) && (child.type === TableHead || (typeof child.type === "string" && child.type === "thead")))
    );

    return (
        <div className={`w-full overflow-auto rounded-xl border border-slate-200 bg-white shadow-sm ${className ?? ""}`}>
            <table className="min-w-full divide-y divide-slate-200">
                {headElement}
                {otherElements.length > 0 && <tbody>{otherElements}</tbody>}
            </table>
        </div>
    );
}

export function TableHead({ children }: TablesProps) {
    return (
        <TableHeadContext.Provider value={true}>
            <thead className="sticky top-0 z-10 bg-white/60 backdrop-blur-sm">
                {children}
            </thead>
        </TableHeadContext.Provider>
    );
}

export function TableRow({ children }: TablesProps) {
    return (
        <tr className="odd:bg-white even:bg-slate-50 hover:bg-slate-100 transition-colors">
            {children}
        </tr>
    );
}

export function TableCell({ children }: TablesProps) {
    const inHead = useContext(TableHeadContext);

    if (inHead) {
        return (
            <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                {children}
            </th>
        );
    }

    return (
        <td className="px-4 py-3 text-sm text-slate-700">
            {children}
        </td>
    );
}