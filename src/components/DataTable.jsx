const ExcelTable = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <table border="1" style={{ marginTop: "20px" }}>
    <caption>Unstructured</caption>
      <thead>
        <tr>
          {Object.keys(data[0]).map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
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

export default ExcelTable;