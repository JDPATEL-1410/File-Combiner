# Smart File Combiner - Feature Documentation

## 🧠 Overview

The **Smart File Combiner** is an intelligent data merging tool that automatically analyzes and combines Excel files with different headers but similar data types. Unlike the traditional CAMS + KFintech combiner which uses predefined mappings, this tool uses AI-powered algorithms to understand your data and suggest optimal column mappings.

## ✨ Key Features

### 1. **Intelligent Column Analysis**
- Automatically detects data types (text, number, date, email, phone, PAN, etc.)
- Identifies semantic meaning of columns (name, amount, ID, status, etc.)
- Provides sample values and statistics for each column

### 2. **Smart Mapping Suggestions**
- Uses fuzzy string matching to find similar column names
- Compares data types and patterns across files
- Calculates confidence scores for each mapping suggestion
- Provides reasons for each suggested match

### 3. **Flexible Mapping Configuration**
- Review and adjust suggested mappings
- Edit unified column names
- Manual override for any mapping
- Visual confidence indicators

### 4. **Seamless Data Merging**
- Combines data from both files using unified headers
- Preserves source information for each row
- Generates comprehensive Excel output with mapping details

## 🚀 How to Use

### Step 1: Upload Files

1. Navigate to the **"Smart File Combiner"** tab (brain icon 🧠)
2. Upload your first Excel/CSV file
3. Upload your second Excel/CSV file
4. The system will automatically analyze both files

### Step 2: Review Mappings

Once both files are uploaded, you'll see:

- **Column Mapping Table** showing:
  - File 1 column names
  - Detected data types
  - Suggested File 2 column matches
  - Unified column names (editable)
  - Confidence scores (Very High, High, Medium, Low)
  - Reasons for the match

**Confidence Levels:**
- 🟢 **Very High (90%+)**: Exact or near-exact match
- 🔵 **High (70-89%)**: Strong similarity in name and data type
- 🟡 **Medium (50-69%)**: Moderate similarity
- 🔴 **Low (30-49%)**: Weak similarity, review recommended

### Step 3: Adjust Mappings (Optional)

- Click on any unified column name to edit it
- Review low-confidence mappings carefully
- Hover over the info icon (ℹ️) to see match reasons

### Step 4: Merge & Export

1. Click **"Apply Mappings & Merge"**
2. Review the merge statistics:
   - Total rows combined
   - Rows from each file
   - Unified column list
3. Preview the first 10 rows of merged data
4. Click **"Download Excel"** to export

## 📊 Technical Details

### Data Type Detection

The system automatically detects the following data types:

| Data Type | Pattern Examples |
|-----------|-----------------|
| **Email** | user@example.com |
| **Phone** | +91-9876543210, (123) 456-7890 |
| **Date** | 2024-01-15, 15/01/2024 |
| **Number** | 123, 45.67, -89 |
| **Currency** | $100, ₹1,000, €50.00 |
| **PAN** | ABCDE1234F |
| **URL** | https://example.com |
| **Percentage** | 45%, 12.5% |
| **Boolean** | true, false, yes, no, 1, 0 |
| **Text** | Any other text |

### Semantic Type Detection

The system identifies semantic meaning based on column names:

| Semantic Type | Matching Terms |
|--------------|----------------|
| **Name** | name, nm, full_name, investor, customer |
| **Email** | email, e-mail, mail, email_id |
| **Phone** | phone, mobile, contact, tel, telephone |
| **Address** | address, addr, location, street, city |
| **Date** | date, dt, time, timestamp, created |
| **Amount** | amount, amt, value, val, price, cost |
| **ID** | id, identifier, code, number, no |
| **Status** | status, state, condition, active |
| **Category** | category, type, class, group |
| **Description** | description, desc, details, notes |

### Mapping Algorithm

The system uses a weighted scoring algorithm:

```
Mapping Score = (Name Similarity × 0.4) + 
                (Data Type Match × 0.3) + 
                (Semantic Type Match × 0.3)
```

**Name Similarity** is calculated using:
- Exact match: 100%
- Contains match: 80%
- Levenshtein distance for fuzzy matching

## 📁 Output Format

### Excel File Structure

The downloaded Excel file contains two sheets:

#### Sheet 1: Merged Data
- All rows from both files combined
- Unified column headers
- `_source` column indicating origin (File 1 or File 2)

#### Sheet 2: Mapping Info
- Original column names
- Unified column names
- Confidence levels
- Useful for audit and reference

## 💡 Use Cases

### 1. **Different Vendor Formats**
Combine data from different vendors who use different column naming conventions:
- Vendor A: "Customer Name", "Invoice Amount", "Invoice Date"
- Vendor B: "Client", "Total", "Date"

### 2. **Regional Data Consolidation**
Merge regional reports with localized headers:
- India: "नाम", "राशि", "तारीख"
- US: "Name", "Amount", "Date"

### 3. **Legacy System Migration**
Combine old and new system exports:
- Old: "CUST_NM", "INV_AMT", "INV_DT"
- New: "CustomerName", "InvoiceAmount", "InvoiceDate"

### 4. **Multi-Source Data Integration**
Integrate data from various sources:
- CRM exports
- Accounting software
- Custom spreadsheets
- Third-party APIs

## ⚠️ Best Practices

### 1. **Data Quality**
- Ensure both files have consistent data formats
- Remove empty rows and columns before upload
- Standardize date formats within each file

### 2. **Column Headers**
- Use descriptive column names
- Avoid special characters in headers
- Keep headers in the first row

### 3. **Review Mappings**
- Always review low-confidence mappings
- Check sample values to verify correctness
- Edit unified names for clarity

### 4. **File Size**
- Works best with files under 10,000 rows
- For larger files, consider splitting into batches
- Browser memory limitations may apply

## 🔧 Troubleshooting

### Issue: No mappings suggested
**Solution**: 
- Check if column names are too different
- Verify data types are compatible
- Try renaming columns to be more descriptive

### Issue: Wrong columns mapped
**Solution**:
- Review confidence scores
- Check sample values in both columns
- Manually edit the unified column name

### Issue: File upload fails
**Solution**:
- Ensure file is in CSV, XLS, or XLSX format
- Check file is not corrupted
- Verify file size is reasonable (<50MB)

### Issue: Merged data looks incorrect
**Solution**:
- Review the mapping table before merging
- Check the Mapping Info sheet in the output
- Verify source data quality

## 🎯 Tips for Best Results

1. **Use Descriptive Headers**: The more descriptive your column names, the better the matching
2. **Consistent Data Types**: Ensure similar columns have similar data formats
3. **Review Before Merging**: Always check the mapping suggestions before applying
4. **Edit Unified Names**: Customize unified column names for your specific needs
5. **Keep Source Files**: Always retain original files for reference

## 🔄 Comparison with CAMS + KFintech Combiner

| Feature | Smart File Combiner | CAMS + KFintech |
|---------|-------------------|-----------------|
| **Flexibility** | Any Excel files | Only CAMS/KFintech |
| **Mapping** | Intelligent, automatic | Predefined, hardcoded |
| **Use Cases** | Universal | Investment data only |
| **Configuration** | Dynamic | Fixed schema |
| **Learning Curve** | Review mappings | Plug and play |

## 📈 Future Enhancements

Planned improvements:
- [ ] Machine learning for improved mapping accuracy
- [ ] Support for more than 2 files
- [ ] Custom mapping templates
- [ ] Data transformation rules
- [ ] Advanced deduplication options
- [ ] Column splitting and merging
- [ ] Data validation rules
- [ ] Export to multiple formats

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the mapping confidence scores
3. Verify your data quality
4. Contact your system administrator

---

**Built with intelligence and flexibility in mind** 🧠✨
