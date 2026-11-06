import { Order } from "@/type/searchParams";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ReactNode, useState } from "react"

interface TableProps {
    children: ReactNode,
    className?: string,
}

interface TableHeaderProps {
    children: ReactNode,
    className?: string,
}

interface TableBodyProps {
    children: ReactNode,
    className?: string,
}

interface TableRowProps {
    children: ReactNode,
    className?: string,
}

interface TableCellProps {
    id?: string,
    children: ReactNode,
    isHeader?: boolean,
    className?: string,
    onClick?: (e: React.MouseEvent<HTMLTableCellElement>, order?: Order) => void
}

const Table: React.FC<TableProps> = ({children, className}) => {
    return <table className={`min-w-full ${className}` }>{children}</table>
}

const TableHeader: React.FC<TableHeaderProps> = ({children , className}) => {
    return <thead className={className}>{children}</thead>
}

const TableBody: React.FC<TableBodyProps> = ({children , className}) => {
    return <tbody className={className}>{children}</tbody>
}

const TableRow: React.FC<TableRowProps> = ({children , className}) => {
    return <tr className={className}>{children}</tr>
}

const TableCell: React.FC<TableCellProps> = ({children , isHeader=false,className, onClick, id}) => {
    const CellTag = isHeader ? "th" : "td"

    const [sortDirection, setSortDirection] = useState(true)

    const handleClick = (e: React.MouseEvent<HTMLTableCellElement>) => {
        setSortDirection((prev) => !prev);
        const order = sortDirection ? "asc" : "desc"
        onClick?.(e , order);
    }

    return <CellTag id={id} onClick={handleClick} className={`${className} text-center`} >
        <div className="flex items-center gap-1">
            {children}
            
            { isHeader && ( 
                sortDirection === true ? (
                    <ChevronUp size={10}/>
                ) : (
                    <ChevronDown size={10} />
                )
            )}
        </div>
    </CellTag>

}


export { Table, TableHeader, TableBody, TableRow, TableCell};


