const path = require('path');
const fs = require('fs').promises;
const { parseProtectedDBF, parseDBFWithoutPassword } = require('../utils/protectedDbfParser');
const { normalizeDBFRows } = require('../utils/dbfNormalizer');
const { writeToExcel } = require('../utils/excelWriter');
const zohoService = require('../services/zohoService');

async function combineFiles(req, res) {
  const tempDir = path.join(__dirname, '../temp', `session_${Date.now()}`);
  const outputDir = path.join(__dirname, '../output');
  const startTime = Date.now();
  
  try {
    // Validate files
    if (!req.files || !req.files.camsFile || !req.files.kfinFile) {
      return res.status(400).json({ 
        error: 'Both CAMS and KFintech DBF files are required'
      });
    }
    
    const camsPassword = req.body.camsPassword || '';
    const kfinPassword = req.body.kfinPassword || '';
    
    await fs.mkdir(tempDir, { recursive: true });
    await fs.mkdir(outputDir, { recursive: true });
    
    const camsFilePath = req.files.camsFile[0].path;
    const kfinFilePath = req.files.kfinFile[0].path;
    
    console.log('📖 Parsing CAMS DBF file...');
    let camsRawRows;
    try {
      if (camsPassword) {
        camsRawRows = await parseProtectedDBF(camsFilePath, camsPassword);
      } else {
        camsRawRows = await parseDBFWithoutPassword(camsFilePath);
      }
    } catch (error) {
      if (camsPassword) {
        try {
          camsRawRows = await parseDBFWithoutPassword(camsFilePath);
        } catch (fallbackError) {
          return res.status(400).json({
            error: 'Failed to parse CAMS file',
            details: error.message
          });
        }
      } else {
        return res.status(400).json({
          error: 'Failed to parse CAMS file',
          details: error.message
        });
      }
    }
    
    console.log('📖 Parsing KFintech DBF file...');
    let kfinRawRows;
    try {
      if (kfinPassword) {
        kfinRawRows = await parseProtectedDBF(kfinFilePath, kfinPassword);
      } else {
        kfinRawRows = await parseDBFWithoutPassword(kfinFilePath);
      }
    } catch (error) {
      if (kfinPassword) {
        try {
          kfinRawRows = await parseDBFWithoutPassword(kfinFilePath);
        } catch (fallbackError) {
          return res.status(400).json({
            error: 'Failed to parse KFintech file',
            details: error.message
          });
        }
      } else {
        return res.status(400).json({
          error: 'Failed to parse KFintech file',
          details: error.message
        });
      }
    }
    
    console.log('🔄 Normalizing data...');
    const camsNormalized = normalizeDBFRows(camsRawRows, 'CAMS');
    const kfinNormalized = normalizeDBFRows(kfinRawRows, 'KFINTECH');
    
    console.log('📦 Combining data...');
    const combinedRows = [...camsNormalized, ...kfinNormalized];
    
    console.log(`✅ Combined ${combinedRows.length} records`);
    
    // Create Excel file
    console.log('📊 Creating Excel file...');
    const fileName = `combined_${Date.now()}.xlsx`;
    const excelOutputPath = path.join(outputDir, fileName);
    const excelInfo = await writeToExcel(combinedRows, excelOutputPath, 'Combined Data');
    
    // Store data in session for later Zoho upload
    global.pendingUploads = global.pendingUploads || {};
    const uploadId = Date.now().toString();
    global.pendingUploads[uploadId] = {
      data: combinedRows,
      fileName: fileName,
      filePath: excelOutputPath,
      createdAt: Date.now()
    };
    
    // Cleanup uploaded files
    await fs.rm(tempDir, { recursive: true, force: true });
    await fs.unlink(camsFilePath).catch(() => {});
    await fs.unlink(kfinFilePath).catch(() => {});
    
    res.json({
      success: true,
      message: 'Files combined successfully. Ready for download.',
      uploadId: uploadId,
      excel: {
        fileName: fileName,
        recordCount: combinedRows.length,
        columnCount: excelInfo.columnCount,
        columns: excelInfo.columns,
        downloadUrl: `/api/download/${fileName}`
      },
      sourceData: {
        camsRecords: camsRawRows.length,
        kfintechRecords: kfinRawRows.length,
        totalRecords: combinedRows.length
      },
      processingTime: Date.now() - startTime
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
    await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
    
    res.status(500).json({ 
      error: 'Failed to process files', 
      details: error.message
    });
  }
}

// New function to upload to Zoho
async function uploadToZoho(req, res) {
  const startTime = Date.now();
  
  try {
    const { uploadId } = req.body;
    
    if (!uploadId || !global.pendingUploads || !global.pendingUploads[uploadId]) {
      return res.status(400).json({
        error: 'Invalid or expired upload session',
        details: 'Please combine files again before uploading to Zoho'
      });
    }
    
    const uploadData = global.pendingUploads[uploadId];
    const combinedRows = uploadData.data;
    
    console.log('☁️ Uploading to Zoho CRM...');
    const moduleName = process.env.ZOHO_CRM_MODULE || 'Transactions';
    
    const batchSize = 100;
    const batches = [];
    
    for (let i = 0; i < combinedRows.length; i += batchSize) {
      batches.push(combinedRows.slice(i, i + batchSize));
    }
    
    let totalSuccess = 0;
    let totalFailed = 0;
    const failedRecords = [];
    
    for (let i = 0; i < batches.length; i++) {
      console.log(`Uploading batch ${i + 1}/${batches.length}...`);
      
      try {
        const result = await zohoService.upsertRecords(moduleName, batches[i]);
        totalSuccess += result.successCount;
        totalFailed += result.failedCount;
        
        if (result.failed && result.failed.length > 0) {
          failedRecords.push(...result.failed);
        }
        
        console.log(`  ✅ Batch ${i + 1}: ${result.successCount} success, ${result.failedCount} failed`);
      } catch (batchError) {
        console.error(`Error in batch ${i + 1}:`, batchError);
        totalFailed += batches[i].length;
        failedRecords.push({
          batch: i + 1,
          error: batchError.message
        });
      }
    }
    
    console.log(`✅ Upload complete: ${totalSuccess} success, ${totalFailed} failed`);
    
    // Clean up the pending upload
    delete global.pendingUploads[uploadId];
    
    res.json({
      success: true,
      message: 'Data successfully uploaded to Zoho CRM',
      zohoUpload: {
        success: totalSuccess,
        failed: totalFailed,
        total: totalSuccess + totalFailed,
        successPercentage: ((totalSuccess / (totalSuccess + totalFailed)) * 100).toFixed(2),
        failedRecords: failedRecords
      },
      uploadTime: Date.now() - startTime
    });
    
  } catch (error) {
    console.error('❌ Zoho upload error:', error);
    
    res.status(500).json({
      error: 'Failed to upload to Zoho CRM',
      details: error.message
    });
  }
}

module.exports = { combineFiles, uploadToZoho };
