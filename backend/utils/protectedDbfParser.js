const fs = require('fs');
const DBF = require('node-dbf');

async function parseProtectedDBF(filePath, password) {
  try {
    console.log(`Reading DBF file: ${filePath}`);
    
    // Read using node-dbf
    const dbf = await DBF.open(filePath);
    
    // Get all records
    const records = await dbf.readRecords();
    
    console.log(`✅ Successfully parsed ${records.length} records from DBF file`);
    return records;
    
  } catch (error) {
    console.error('DBF parsing error:', error);
    throw new Error(`Failed to parse DBF file: ${error.message}`);
  }
}

async function parseDBFWithoutPassword(filePath) {
  try {
    console.log(`Reading plain DBF file: ${filePath}`);
    
    const dbf = await DBF.open(filePath);
    const records = await dbf.readRecords();
    
    console.log(`✅ Successfully parsed ${records.length} records`);
    return records;
    
  } catch (error) {
    console.error('DBF parsing error:', error);
    throw new Error(`Failed to parse DBF file: ${error.message}`);
  }
}

module.exports = { 
  parseProtectedDBF,
  parseDBFWithoutPassword 
};
