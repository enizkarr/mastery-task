


 const ExcelTableStructured = ({ data }) => {
  if (!data || data.length === 0) return null;

    // const {currency, documentNumber, documentType, dueDate, issueDate, items, supplier, subtotal, tax} = structuredData;

  
  return (
    <table border="1" style={{ marginTop: "20px" }}> 
    <caption>Structured</caption>
      <thead> 
        <tr>
          {Object.keys(data.items[0]).map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.items.map((row, index) => (
          <tr key={index}>
            {Object.values(row).map((value, i) => (
              <td key={i}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExcelTableStructured;