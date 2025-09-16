# Uyarnilai Jobs - Web Application

A modern, responsive web application for managing and displaying job listings from your Instagram page. This application connects to Google Sheets to dynamically display job opportunities with search functionality.

## Features

- 🎨 **Modern UI/UX**: Beautiful, responsive design with smooth animations
- 🔍 **Smart Search**: Search by Job ID, Role, or Company name
- 📊 **Google Sheets Integration**: Automatically sync job data from Google Sheets
- 📱 **Mobile Responsive**: Works perfectly on all devices
- ⚡ **Fast Loading**: Optimized performance with loading indicators
- 🎯 **One-Click Apply**: Direct links to job applications

## Setup Instructions

### 1. File Structure
```
Uyarnilai_Jobs/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── logo.png           # Company logo
└── README.md          # This file
```

### 2. Google Sheets Setup

#### Step 1: Create Your Google Sheet
1. Create a new Google Sheets document
2. Set up columns in this exact order:
   - Column A: **ID** (Job ID numbers: 1, 2, 3, etc.)
   - Column B: **Role** (Job titles: Software Engineer, Data Scientist, etc.)
   - Column C: **Company** (Company names: TechCorp, DataFlow Inc, etc.)
   - Column D: **Job Link** (Direct URLs to job applications)

#### Step 2: Make Sheet Public
1. Click "Share" in your Google Sheet
2. Change access to "Anyone with the link can view"
3. Copy the sheet ID from the URL (the long string between `/d/` and `/edit`)

#### Step 3: Get Google Sheets API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials (API Key)
5. Restrict the API key to Google Sheets API only

#### Step 4: Configure the Application
1. Open `script.js`
2. Replace the CONFIG values:
   ```javascript
   const CONFIG = {
       GOOGLE_SHEETS_ID: 'your_actual_sheet_id_here',
       GOOGLE_API_KEY: 'your_actual_api_key_here',
       SHEET_NAME: 'Sheet1', // Your sheet name
       RANGE: 'A:D' // Data range
   };
   ```
3. Uncomment the actual API call in `loadJobsFromGoogleSheets()`
4. Comment out the `loadSampleData()` call

### 3. Running the Application

#### Option 1: Simple File Server
```bash
# Navigate to project directory
cd /path/to/Uyarnilai_Jobs

# Start a simple HTTP server
python3 -m http.server 8000
# OR
python -m SimpleHTTPServer 8000

# Open browser to http://localhost:8000
```

#### Option 2: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

#### Option 3: Direct File Opening
Simply double-click `index.html` to open in your browser (some features may be limited due to CORS)

## Google Sheets Data Format

Your Google Sheet should look like this:

| ID | Role | Company | Job Link |
|----|------|---------|----------|
| 1 | Software Engineer | TechCorp | https://techcorp.com/careers/software-engineer |
| 2 | Data Scientist | DataFlow Inc | https://dataflow.com/jobs/data-scientist |
| 3 | Frontend Developer | WebSolutions | https://websolutions.com/careers/frontend-dev |

## Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --accent-color: #48bb78;
}
```

### Adding More Search Fields
Modify the search function in `script.js` to include additional fields:
```javascript
filteredJobs = allJobs.filter(job => 
    job.id.toLowerCase().includes(searchTerm) ||
    job.role.toLowerCase().includes(searchTerm) ||
    job.company.toLowerCase().includes(searchTerm) ||
    job.location?.toLowerCase().includes(searchTerm) // Add new fields
);
```

## Troubleshooting

### Common Issues

1. **Jobs not loading**
   - Check your Google Sheets ID and API key
   - Ensure the sheet is publicly accessible
   - Check browser console for errors

2. **CORS errors**
   - Use a local server instead of opening the file directly
   - Ensure your API key has proper permissions

3. **Search not working**
   - Check that your data format matches the expected structure
   - Verify column names and data types

### Browser Console
Open browser developer tools (F12) to see detailed error messages and setup instructions.

## Security Notes

- Never commit your actual API key to version control
- Consider using environment variables for production
- Regularly rotate your API keys
- Monitor API usage in Google Cloud Console

## Support

For issues or questions:
1. Check the browser console for error messages
2. Verify your Google Sheets setup
3. Ensure all file paths are correct
4. Test with sample data first

## License

This project is created for Uyarnilai Jobs. All rights reserved.
