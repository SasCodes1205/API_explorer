import * as XLSX from 'xlsx-js-style';
import { saveAs } from 'file-saver';

export const createExcelFile = (data, filename = "Export.xlsx") => {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(data);

  // Manually set column widths
  worksheet['!cols'] = [
    { wch: 15 }, { wch: 20 }, { wch: 30 }, { wch: 30 }, { wch: 20 }, { wch: 50 }, { wch: 50 }
  ];

  const headerRowIndex = 5;  // Correct header row index, assuming 0-based indexing
  const headerRow = data[headerRowIndex];

  // Define styles for headers
  const headerStyle = {
    fill: {
      patternType: "solid",
      fgColor: { rgb: "FFFF00" }  // Yellow background
    },
    font: {
      bold: true,
      sz: 14,  // Font size for headers
      color: { rgb: "000000" }  // Black text color
    },
    alignment: {
      horizontal: "center",
      vertical: "center"
    }
  };

  // Style for wrapping text in 'Request' and 'Response' columns
  const wrapText = {
    alignment: {
      wrapText: true,
      vertical: "top"  // Align text to the top of the cell
    }
  };

  // Define a bold style for non-header but important rows with the same font size as headers
  const boldStyle = {
    font: {
      bold: true,
      sz: 14,  // Matching font size with headers
      color: { rgb: "000000" }  // Black text color
    }
  };

  // Apply styles to header cells and set wrap text for specific columns
  headerRow.forEach((_, colIndex) => {
    const cellAddress = XLSX.utils.encode_cell({ r: headerRowIndex, c: colIndex });
    if (!worksheet[cellAddress]) {
      worksheet[cellAddress] = { t: 's', v: headerRow[colIndex] };
    }
    // Start with default header style
    worksheet[cellAddress].s = headerStyle;

    // Check if the column is 'Request' or 'Response' and merge styles
    if (headerRow[colIndex] === 'Request' || headerRow[colIndex] === 'Response') {
      worksheet[cellAddress].s = {
        ...worksheet[cellAddress].s,
        alignment: {
          ...worksheet[cellAddress].s.alignment, // inherit other alignment settings
          wrapText: true,
          vertical: "center",  // Ensure text is vertically centered
          horizontal: "center" // Ensure text is horizontally centered
        }
      };
    }
  });

  // Apply bold style to specified non-header rows and maintain previous styles
  for (let R = 0; R < headerRowIndex; R++) {  // Adjust for the number of rows before header
    for (let C = 0; C < data[R].length; C++) {  // Iterate over columns in the row
      const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
      worksheet[cellAddress] = worksheet[cellAddress] || { t: 's', v: data[R][C] };  // Ensure cell exists
      worksheet[cellAddress].s = boldStyle;
    }
  }

  // Optionally apply center alignment to all cells in the sheet
  if (worksheet['!ref']) {
    const range = XLSX.utils.decode_range(worksheet['!ref']);
    for (let R = headerRowIndex + 1; R <= range.e.r; R++) {
      for (let C = 0; C < headerRow.length; C++) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        worksheet[cellAddress] = worksheet[cellAddress] || { t: 's', v: '' };  // Ensure cell exists
        worksheet[cellAddress].s = {
          ...worksheet[cellAddress].s,
          alignment: {
            horizontal: "center",
            vertical: "center"
          }
        };

        // Also apply wrapping to 'Request' and 'Response' cells for all rows
        if (headerRow[C] === 'Request' || headerRow[C] === 'Response') {
          worksheet[cellAddress].s = { ...worksheet[cellAddress].s, ...wrapText };
        }
      }
    }
  }

  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'binary', cellStyles: true });

  const buf = new ArrayBuffer(wbout.length);
  const view = new Uint8Array(buf);
  for (let i = 0; i < wbout.length; i++) {
    view[i] = wbout.charCodeAt(i) & 0xFF;
  }

  const blob = new Blob([buf], { type: "application/octet-stream" });
  saveAs(blob, filename);
};
