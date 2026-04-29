const structured  = {
    items: [],
    totalAmount: 0
}

export const invoiceMapping = (rows) => {
    return {
        invoiceNumber: rows[0]?.InvoiceNo,
        totalAmount: rows.reduce(())
    }
}

export const mapRows = (rows) => {
    return rows.map((row, index) => ( {
        id: index+1,
        description: rows.desc || "",
        quantity: Number(row.qty) || 0 , 
        unitPrice: Number(row.price) || 0,

        total:
            Number(row.total) ||
            (Number(row.qty || 0) * Number(row.price || 0));
    }))
}