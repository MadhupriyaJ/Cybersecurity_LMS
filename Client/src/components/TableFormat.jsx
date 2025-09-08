function TableFormat({ topicData, activeIndex, setActiveIndex }) {
  if (!topicData || topicData.length === 0) return <div>No data</div>;

  const activeTopic = topicData[activeIndex];
  let tableData;

  try {
    const fixedJson = activeTopic.Description.replace(/\\/g, "\\\\");
    tableData = JSON.parse(fixedJson);
  } catch (err) {
    console.error("Invalid JSON", err);
    return <div>Invalid table data</div>;
  }

  return (
    <>
      {/* Tabs */}
      {topicData.length > 1 && (
        <div className="flex space-x-4 mb-4 border-b">
          {topicData.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`px-4 py-2 text-sm font-medium ${
                activeIndex === i
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500"
              }`}
            >
              {t.SectionTitle}
            </button>
          ))}
        </div>
      )}

      {/* ✅ Section Description */}
      {activeTopic?.SectionDescription && (
        <div className="mb-4 p-3 bg-gray-50 rounded text-gray-700">
          {activeTopic.SectionDescription}
        </div>
      )}

      {/* Table */}
      <table className="table border text-sm text-gray-700 ">
        <thead>
          <tr>
            {tableData.headers.map((header, i) => (
              <th key={i} className="p-3 border">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="p-3 border">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default TableFormat;
