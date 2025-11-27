require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const { combineFiles, uploadToZoho } = require('./controllers/combineController');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for DBF file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { 
    fileSize: 50 * 1024 * 1024,
    files: 2
  },
  fileFilter: (req, file, cb) => {
    const allowedExtensions = ['.dbf', '.DBF'];
    const hasValidExtension = allowedExtensions.some(ext => 
      file.originalname.toLowerCase().endsWith(ext)
    );
    
    if (hasValidExtension) {
      cb(null, true);
    } else {
      cb(new Error('Only DBF files are allowed'));
    }
  }
});

// Routes
app.post(
  '/api/combine',
  upload.fields([
    { name: 'camsFile', maxCount: 1 },
    { name: 'kfinFile', maxCount: 1 }
  ]),
  combineFiles
);

// Download combined Excel file
app.get('/api/download/:filename', (req, res) => {
  try {
    const filePath = path.join(__dirname, 'output', req.params.filename);
    res.download(filePath, (err) => {
      if (err) {
        console.error('Download error:', err);
        res.status(404).json({ error: 'File not found' });
      }
    });
  } catch (error) {
    res.status(404).json({ error: 'File not found' });
  }
});

// Upload to Zoho CRM
app.post('/api/upload-to-zoho', uploadToZoho);

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    version: '2.0 - DBF + Excel + Zoho CRM'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`   Combine: /api/combine (POST)`);
  console.log(`   Download: /api/download/:filename (GET)`);
  console.log(`   Upload to Zoho: /api/upload-to-zoho (POST)`);
});
