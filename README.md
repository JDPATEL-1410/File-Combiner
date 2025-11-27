# 🧠 Smart File Combiner Platform

An intelligent platform for combining Excel files with different headers using AI-powered column mapping. Perfect for merging data from different vendors, systems, or regional formats.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 🎯 Three Powerful Tools in One Platform

#### 1. **DBF to Excel Converter**
- Convert DBF files to Excel format
- Batch processing support
- Simple drag-and-drop interface

#### 2. **CAMS + KFintech Data Combiner**
- Predefined mappings for investment data
- Supports CSV, Excel, DBF, and ZIP files
- Password-protected ZIP support
- Zoho CRM integration
- Data validation and deduplication

#### 3. **🧠 Smart File Combiner** (NEW!)
- **AI-Powered Column Mapping**: Automatically analyzes and suggests column mappings
- **Manual Override**: Full control with dropdown selectors for each column
- **Intelligent Analysis**: Detects 10+ data types and semantic meanings
- **Flexible Naming**: Edit unified column names to your preference
- **Confidence Scoring**: See AI confidence levels for each suggestion
- **Universal Compatibility**: Works with ANY Excel/CSV files

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/file-combiner-platform.git

# Navigate to frontend directory
cd file-combiner-platform/frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The application will open at `http://localhost:3000`

## 📖 Usage

### Smart File Combiner (3 Simple Steps)

#### Step 1: Upload Files
- Upload your first Excel/CSV file
- Upload your second Excel/CSV file
- System automatically analyzes both files

#### Step 2: Configure Mappings
- Review AI-suggested column mappings
- Use dropdown selectors to choose File 2 columns
- Edit unified column names
- See confidence scores and match reasons

#### Step 3: Download
- Review merge statistics
- Preview combined data
- Download Excel file with merged data

### Example Use Case

**Before:**
- **File 1**: `Customer_Name`, `Invoice_Amount`, `Invoice_Date`
- **File 2**: `Client`, `Total`, `Date`

**After Smart Combiner:**
- **Merged File**: `CustomerName`, `InvoiceAmount`, `TransactionDate`
- All data combined with unified headers!

## 🧠 Intelligence Features

### Data Type Detection
- Email, Phone, Date, Number, Currency
- PAN, URL, Percentage, Boolean, Text

### Semantic Analysis
- Name, Email, Phone, Address, Date
- Amount, ID, Status, Category, Description

### Fuzzy Matching
- Levenshtein distance algorithm
- Weighted scoring (Name 40%, Type 30%, Semantic 30%)
- Confidence levels: Very High, High, Medium, Low

## 📊 Technology Stack

- **Frontend**: React 19.2.0
- **UI Framework**: Material-UI
- **File Processing**: XLSX, JSZip
- **API Integration**: Axios (Zoho CRM)

## 📁 Project Structure

```
file-combiner-platform/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SmartFileCombiner.js
│   │   │   ├── MultiFileUploadCard.js
│   │   │   ├── DataPreviewTable.js
│   │   │   └── ValidationResults.js
│   │   ├── services/
│   │   │   ├── IntelligentMapper.js
│   │   │   ├── FileParser.js
│   │   │   ├── HeaderMapper.js
│   │   │   ├── MergeService.js
│   │   │   ├── ExcelGenerator.js
│   │   │   └── ZohoUploader.js
│   │   └── App.js
│   └── package.json
├── backend/
│   └── (optional backend services)
├── SMART_FILE_COMBINER.md
├── MANUAL_SELECTION_FEATURE.md
└── README.md
```

## 🎨 Screenshots

### Smart File Combiner Interface
![Smart Combiner](docs/screenshots/smart-combiner.png)

### Column Mapping Configuration
![Mapping](docs/screenshots/mapping-config.png)

## 📚 Documentation

- **[Smart File Combiner Guide](SMART_FILE_COMBINER.md)** - Comprehensive documentation
- **[Quick Start Guide](SMART_COMBINER_QUICKSTART.md)** - Get started in 3 steps
- **[Manual Selection Feature](MANUAL_SELECTION_FEATURE.md)** - Manual column mapping guide
- **[Features Update](FEATURES_UPDATE.md)** - All platform features
- **[Implementation Summary](IMPLEMENTATION_SUMMARY.md)** - Technical details

## 🔧 Configuration

### Zoho CRM Integration (Optional)

Create a `.env` file in the frontend directory:

```env
REACT_APP_ZOHO_AUTH_TOKEN=your_auth_token
REACT_APP_ZOHO_ORG_ID=your_org_id
REACT_APP_ZOHO_MODULE_NAME=Investments
```

## 🎯 Use Cases

1. **Vendor Data Integration**: Combine data from different vendors
2. **Regional Consolidation**: Merge regional reports with localized headers
3. **System Migration**: Combine old and new system exports
4. **Multi-Source Integration**: Integrate CRM, accounting, and custom data

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Built with ❤️ using React and Material-UI
- Inspired by the need for flexible data integration
- Powered by AI-driven intelligence

## 📞 Support

For issues or questions:
1. Check the [documentation](SMART_FILE_COMBINER.md)
2. Open an [issue](https://github.com/yourusername/file-combiner-platform/issues)
3. Contact support

---

**Made with 🧠 intelligence and ⚡ performance**
