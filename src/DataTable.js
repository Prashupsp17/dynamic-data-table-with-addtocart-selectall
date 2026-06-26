import { useState, useEffect } from "react";
const DataTable = ({
  data,
  columns,
  handleCheckboxes,
  search,
  setSearch,
  handleSearch,
  addToCart,
  handleSelectAll,
}) => {
  return (
    <>
      <input
        placeholder="search here"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <input
              type="checkbox"
              checked={addToCart.length === data.length}
              onChange={(e) => handleSelectAll(e.target.checked)}
            />
            {columns.map((col, i) => {
              return <th>{col.colName}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            return (
              <tr>
                <input
                  type="checkbox"
                  checked={addToCart.some((item, i) => item.id === row.id)}
                  onChange={(e) => handleCheckboxes(row, e.target.checked)}
                />
                {columns.map((col, i) => {
                  return (
                    <td>
                      {col.type === "image" ? (
                        <img src={row.thumbnail} width="50" alt="product-img" />
                      ) : (
                        row[col.accessor]
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default DataTable;
