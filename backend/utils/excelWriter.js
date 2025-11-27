const ExcelJS = require('exceljs');
const path = require('path');

async function writeToExcel(rows, filePath, sheetName = 'Data') {
  try {
    if (!rows || rows.length === 0) {
      throw new Error('No data to write to Excel');
    }
    
    // Create workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);
    
    // Get all unique column names
    const allColumns = new Set();
    rows.forEach(row => {
      Object.keys(row).forEach(key => allColumns.add(key));
    });
    
    const columns = Array.from(allColumns);
    
    // Define worksheet columns
    worksheet.columns = columns.map(col => ({
      header: col,
      key: col,
      width: 15
    }));
    
    // Style header row
    worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF667eea' }
    };
    worksheet.getRow(1).alignment = { horizontal: 'center', vertical: 'center' };
    
    // Add data rows
    rows.forEach(row => {
      worksheet.addRow(row);
    });
    
    // Auto-fit columns
    worksheet.columns.forEach(column => {
      let maxLength = column.header.length;
      column.eachCell({ includeEmpty: false }, cell => {
        const cellLength = cell.value ? cell.value.toString().length : 0;
        if (cellLength > maxLength) {
          maxLength = cellLength;
        }
      });
      column.width = Math.min(maxLength + 2, 50);
    });
    
    // Add borders
    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell, colNumber) => {
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFcbd5e0' } },
          left: { style: 'thin', color: { argb: 'FFcbd5e0' } },
          bottom: { style: 'thin', color: { argb: 'FFcbd5e0' } },
          right: { style: 'thin', color: { argb: 'FFcbd5e0' } }
        };
      });
    });
    
    // Write to file
    await workbook.xlsx.writeFile(filePath);
    console.log(`✅ Excel file created: ${filePath}`);
    
    return {
      filePath,
      recordCount: rows.length,
      columnCount: columns.length,
      columns: columns
    };
    
  } catch (error) {
    console.error('Excel write error:', error);
    throw new Error(`Failed to write Excel file: ${error.message}`);
  }
}

module.exports = { writeToExcel };
