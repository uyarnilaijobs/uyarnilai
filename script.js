// Configuration
const CONFIG = {
    // Replace with your Google Sheets ID and API key
    GOOGLE_SHEETS_ID: '1fHjQAFJL3H_jUKKpzX8afCXe_CYbtKFoGTUZ_bQ5_6U',
    GOOGLE_API_KEY: 'AIzaSyA9UQINllt1Kb7yEeMCsToxGvHdm-HDNQY',
    SHEET_NAME: 'Sheet1', // Change this to your sheet name
    RANGE: 'A:D' // Assuming columns A-D contain ID, Role, Company, Job Link
};

// Global variables
let allJobs = [];
let filteredJobs = [];

// DOM elements
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const jobsTableBody = document.getElementById('jobsTableBody');
const jobCount = document.getElementById('jobCount');
const loadingIndicator = document.getElementById('loadingIndicator');
const tableSection = document.querySelector('.table-section');
const noResults = document.getElementById('noResults');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

// Initialize the application
function initializeApp() {
    // Show loading indicator
    showLoading();
    
    // Load jobs from Google Sheets
    loadJobsFromGoogleSheets();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Clear search button
    clearSearchBtn.addEventListener('click', clearSearch);
}

// Load jobs from Google Sheets
async function loadJobsFromGoogleSheets() {
    try {
        // For demo purposes, we'll use sample data
        // Replace this with actual Google Sheets API call
        await loadSampleData();
        
        // Uncomment below for actual Google Sheets integration
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${CONFIG.GOOGLE_SHEETS_ID}/values/${CONFIG.SHEET_NAME}!${CONFIG.RANGE}?key=${CONFIG.GOOGLE_API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        processGoogleSheetsData(data.values);
        
    } catch (error) {
        console.error('Error loading jobs:', error);
        showError('Failed to load job listings. Please try again later.');
    }
}

// Load sample data for demonstration
async function loadSampleData() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const sampleJobs = [
        ['1', 'Software Engineer', 'TechCorp', 'https://techcorp.com/careers/software-engineer'],
        ['2', 'Data Scientist', 'DataFlow Inc', 'https://dataflow.com/jobs/data-scientist'],
        ['3', 'Frontend Developer', 'WebSolutions', 'https://websolutions.com/careers/frontend-dev'],
        ['4', 'Product Manager', 'InnovateLab', 'https://innovatelab.com/jobs/product-manager'],
        ['5', 'DevOps Engineer', 'CloudTech', 'https://cloudtech.com/careers/devops'],
        ['6', 'UX Designer', 'DesignStudio', 'https://designstudio.com/jobs/ux-designer'],
        ['7', 'Backend Developer', 'ServerSide Co', 'https://serverside.com/careers/backend-dev'],
        ['8', 'Machine Learning Engineer', 'AI Innovations', 'https://aiinnovations.com/jobs/ml-engineer']
    ];
    
    processGoogleSheetsData(sampleJobs);
}

// Process Google Sheets data
function processGoogleSheetsData(data) {
    if (!data || data.length === 0) {
        showError('No job data found.');
        return;
    }
    
    // Skip header row if present
    const jobData = data[0][0].toLowerCase().includes('id') ? data.slice(1) : data;
    
    allJobs = jobData.map((row, index) => ({
        id: row[0] || `job-${index + 1}`,
        role: row[1] || 'Not specified',
        company: row[2] || 'Not specified',
        link: row[3] || '#'
    }));
    
    filteredJobs = [...allJobs];
    hideLoading();
    renderJobs();
    updateJobCount();
}

// Render jobs in the table
function renderJobs() {
    if (filteredJobs.length === 0) {
        showNoResults();
        return;
    }
    
    hideNoResults();
    
    jobsTableBody.innerHTML = '';
    
    filteredJobs.forEach((job, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>#${job.id}</strong></td>
            <td>${job.role}</td>
            <td>${job.company}</td>
            <td>
                <button class="apply-btn" onclick="openJobLink('${job.link}')">
                    Apply
                </button>
            </td>
        `;
        
        // Add stagger animation delay
        row.style.animationDelay = `${index * 0.1}s`;
        
        jobsTableBody.appendChild(row);
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        clearSearch();
        return;
    }
    
    // Show clear button
    clearSearchBtn.style.display = 'block';
    
    // Filter jobs based on search term
    filteredJobs = allJobs.filter(job => 
        job.id.toLowerCase().includes(searchTerm) ||
        job.role.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm)
    );
    
    renderJobs();
    updateJobCount();
}

// Clear search
function clearSearch() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    filteredJobs = [...allJobs];
    renderJobs();
    updateJobCount();
}

// Open job link in new tab
function openJobLink(url) {
    if (url && url !== '#') {
        window.open(url, '_blank', 'noopener,noreferrer');
    } else {
        alert('Job link not available. Please contact us for more information.');
    }
}

// Update job count display
function updateJobCount() {
    const count = filteredJobs.length;
    const total = allJobs.length;
    
    if (searchInput.value.trim() !== '') {
        jobCount.textContent = `${count} of ${total} jobs found`;
    } else {
        jobCount.textContent = `${total} jobs available`;
    }
}

// Show loading indicator
function showLoading() {
    loadingIndicator.style.display = 'block';
    tableSection.style.display = 'none';
}

// Hide loading indicator
function hideLoading() {
    loadingIndicator.style.display = 'none';
    tableSection.style.display = 'block';
}

// Show no results message
function showNoResults() {
    document.querySelector('.table-container').style.display = 'none';
    noResults.style.display = 'block';
}

// Hide no results message
function hideNoResults() {
    document.querySelector('.table-container').style.display = 'block';
    noResults.style.display = 'none';
}

// Show error message
function showError(message) {
    hideLoading();
    jobsTableBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align: center; padding: 40px; color: #e53e3e;">
                <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <br>
                ${message}
            </td>
        </tr>
    `;
    jobCount.textContent = 'Error loading jobs';
}

// Utility function to debounce search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to search
const debouncedSearch = debounce(handleSearch, 300);
searchInput.addEventListener('input', debouncedSearch);

// Instructions for Google Sheets integration
console.log(`
🚀 GOOGLE SHEETS INTEGRATION SETUP:

1. Create a Google Sheets document with your job data
2. Make sure your sheet has columns: ID, Role, Company, Job Link
3. Get your Google Sheets ID from the URL
4. Get a Google Sheets API key from Google Cloud Console
5. Replace the values in CONFIG object:
   - GOOGLE_SHEETS_ID: Your sheet ID
   - GOOGLE_API_KEY: Your API key
   - SHEET_NAME: Your sheet name (default: 'Sheet1')
   - RANGE: Your data range (default: 'A:D')

6. Uncomment the actual API call in loadJobsFromGoogleSheets()
7. Comment out the loadSampleData() call

For now, the app is running with sample data for demonstration.
`);

// Add smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';
