// // server.js
// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const cors = require('cors');
// const { Parser } = require('json2csv'); // For Excel/CSV data export
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 3000;





// // Array to store all submission data (In a real app, use a database)
// const submissions = [];
// const DATA_FILE = path.join(__dirname, 'submissions.csv');

// // --- Middleware Setup ---
// app.use(cors()); // Enable CORS for frontend communication
// app.use(express.urlencoded({ extended: true })); // Handle standard form data
// app.use(express.json()); // Handle JSON data

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//     // ... possibly other code like the data file path log ...
// });
// // 1. Serve the /public directory for all static files (HTML, CSS, JS)
// app.use(express.static(path.join(__dirname, 'public')));

// // 2. Serve the /attachments directory (This was already in place, but listed again for clarity)
// app.use('/attachments', express.static(path.join(__dirname, 'attachments')));

// // 3. Root Route: Redirect the base URL to your submission form
// app.get('/', (req, res) => {
//     // Serves the index.html file located in the /public folder
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// // 1. Ensure the base 'attachments' directory exists
// const ATTACHMENT_DIR = path.join(__dirname, 'attachments');
// if (!fs.existsSync(ATTACHMENT_DIR)) {
//     fs.mkdirSync(ATTACHMENT_DIR, { recursive: true });
// }

// // 2. Multer Storage Configuration
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         // Use the base folder first
//         cb(null, ATTACHMENT_DIR);
//     },
//     filename: (req, file, cb) => {
//         // Get the full name from the form body
//         const fullName = req.body.Name || 'Unknown_User';
        
//         // Sanitize the name for use in a filename (replace spaces with underscores)
//         const safeName = fullName.replace(/\s+/g, '_');
        
//         // Get the original file extension
//         const ext = path.extname(file.originalname);
        
//         // Define the final custom file name: "FullName_Screenshot.ext"
//         const finalFileName = `${safeName}_Screenshot${ext}`;
        
//         // The file is initially saved in the ATTACHMENT_DIR with this name
//         cb(null, finalFileName);
//     }
// });

// // Configure Multer to handle a single file input named 'Payment_Screenshot'
// const upload = multer({ 
//     storage: storage,
//     limits: { fileSize: 5 * 1024 * 1024 } // Optional: 5MB limit
// }).single('Payment_Screenshot'); // NOTE: This name must match the 'name' attribute in your HTML form!

// // --- API Endpoint for Form Submission ---
// app.post('/submit', (req, res) => {
//     upload(req, res, async (err) => {
//         if (err instanceof multer.MulterError) {
//             // A Multer error occurred during upload (e.g., file size limit)
//             console.error("Multer Error:", err);
//             return res.status(400).send({ message: `Upload error: ${err.message}` });
//         } else if (err) {
//             // An unknown error occurred
//             console.error("General Error:", err);
//             return res.status(500).send({ message: 'An unknown error occurred during submission.' });
//         }

//         // --- Success: File Uploaded & Form Data Available ---
        
//         // The uploaded file object is available in req.file
//         // The form data is available in req.body

//         // 1. Prepare Data for Storage
//         const submissionData = {
//             'Timestamp': new Date().toISOString(),
//             'Name': req.body.Name,
//             'Mobile Number': req.body['Mobile Number'],
//             'Mail ID': req.body['Mail ID'],
//             'Degree': req.body.Degree,
//             'Year': req.body.Year,
//             'Expectations': req.body.Expectations,
//             'Attachment Filename': req.file ? req.file.filename : 'N/A',
//             // Create a path to where the file is stored relative to the server
//             'Attachment Path': req.file ? path.join('attachments', req.file.filename) : 'N/A'
//         };

//         submissions.push(submissionData);
//         console.log("New Submission:", submissionData);

//         // 2. Export Data to CSV (Excel format)
//         try {
//             const parser = new Parser();
//             const csv = parser.parse(submissions);
            
//             // Write the updated CSV data to a file
//             fs.writeFileSync(DATA_FILE, csv);
//             console.log("Submissions successfully saved to CSV.");

//         } catch (csvError) {
//             console.error("CSV Export Error:", csvError);
//         }

//         // Redirect the user back to a success page or send a success message
//         res.status(200).send({ message: 'Submission received successfully!', filename: req.file.filename });
//     });
// });


// // --- Step 3: Admin Endpoint to Download Data ---
// app.get('/admin/download-data', (req, res) => {
//     // In a production environment, you MUST add authentication here!
//     if (fs.existsSync(DATA_FILE)) {
//         res.download(DATA_FILE, 'Initiative_Submissions.csv'); // Download as Excel-compatible CSV
//     } else {
//         res.status(404).send('Submission data not found.');
//     }
// });

// // --- Step 4: Admin Endpoint to Serve Files ---
// app.use('/attachments', express.static(ATTACHMENT_DIR));
// // Files can now be accessed via: http://<YOUR_SERVER_URL>/attachments/Person_Name_Screenshot.jpg

// // Start Server
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//     console.log(`Data will be saved in ${DATA_FILE}`);
// });

// // Function to read CSV and convert to JSON
// const csv = require('csvtojson');

// app.get('/admin/data', async (req, res) => {
//     // In a production environment, you MUST add authentication here!
//     if (fs.existsSync(DATA_FILE)) {
//         try {
//             // Read the CSV file and convert it to a JavaScript array (JSON)
//             const jsonArray = await csv().fromFile(DATA_FILE);
//             res.json(jsonArray);
//         } catch (error) {
//             console.error("Error converting CSV to JSON:", error);
//             res.status(500).json({ message: "Failed to read submission data." });
//         }
//     } else {
//         res.json([]); // Send an empty array if no submissions exist yet
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });










// server.js (CORRECTED)

// -----------------------------------------------------
// I. DEPENDENCIES & SETUP
// -----------------------------------------------------

process.on('uncaughtException', (err) => {
  console.error('\n\n--- CRITICAL STARTUP CRASH ---');
  console.error('Error Details:', err.stack);
  console.error('------------------------------\n');
  process.exit(1); // Ensure it exits cleanly after logging
});
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const { Parser } = require('json2csv'); // For Excel/CSV data export
const csv = require('csvtojson');      // FIX 3: Moved to the top
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// TOP OF server.js FILE



// require('express'); ... and the rest of your code follows

// Array to store all submission data (In a real app, use a database)
const submissions = [];
const DATA_FILE = path.join(__dirname, 'submissions.csv'); // FIX 4: Consolidate path definitions

// 1. Ensure the base 'attachments' directory exists
const ATTACHMENT_DIR = path.join(__dirname, 'attachments'); // FIX 4: Consolidate path definitions
if (!fs.existsSync(ATTACHMENT_DIR)) {
    fs.mkdirSync(ATTACHMENT_DIR, { recursive: true });
}

// -----------------------------------------------------
// II. MIDDLEWARE (Must be defined BEFORE app.listen)
// -----------------------------------------------------

// Global Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());



// Static File Middleware (FIX 2: Moved up)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/attachments', express.static(ATTACHMENT_DIR));

// -----------------------------------------------------
// III. MULTER CONFIGURATION (Uses ATTACHMENT_DIR defined above)
// -----------------------------------------------------

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, ATTACHMENT_DIR);
    },
    filename: (req, file, cb) => {
        const fullName = req.body.Name || 'Unknown_User';
        const safeName = fullName.replace(/\s+/g, '_');
        const ext = path.extname(file.originalname);
        const finalFileName = `${safeName}_Screenshot${ext}`;
        cb(null, finalFileName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }
}).single('Payment_Screenshot');

// -----------------------------------------------------
// IV. ROUTES (Must be defined BEFORE app.listen)
// -----------------------------------------------------

// Root Route - Serves Submission Form (index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Submission Endpoint (Handles form submission and file upload)
app.post('/submit', (req, res) => {
    upload(req, res, async (err) => {
        // ... (Your existing submission logic goes here) ...
        
        if (err instanceof multer.MulterError) {
            console.error("Multer Error:", err);
            return res.status(400).send({ message: `Upload error: ${err.message}` });
        } else if (err) {
            console.error("General Error:", err);
            return res.status(500).send({ message: 'An unknown error occurred during submission.' });
        }

        const submissionData = {
            'Timestamp': new Date().toISOString(),
            'Name': req.body.Name,
            'Mobile Number': req.body['Mobile Number'],
            'Mail ID': req.body['Mail ID'],
            'Degree': req.body.Degree,
            'Year': req.body.Year,
            'Expectations': req.body.Expectations,
            'Attachment Filename': req.file ? req.file.filename : 'N/A',
            'Attachment Path': req.file ? path.join('attachments', req.file.filename) : 'N/A'
        };

        submissions.push(submissionData);
        console.log("New Submission:", submissionData);

        try {
            const parser = new Parser();
            const csvData = parser.parse(submissions);
            fs.writeFileSync(DATA_FILE, csvData);
            console.log("Submissions successfully saved to CSV.");
        } catch (csvError) {
            console.error("CSV Export Error:", csvError);
        }

        // Redirect the user back to a success page or send a success message
        // For simple testing, you might just redirect to the admin page or send a success JSON.
        res.status(200).send({ message: 'Submission received successfully!', filename: req.file.filename });
    });
});

// Admin Data Endpoint (Feeds data to admin.html)
app.get('/admin/data', async (req, res) => {
    if (fs.existsSync(DATA_FILE)) {
        try {
            const jsonArray = await csv().fromFile(DATA_FILE);
            res.json(jsonArray);
        } catch (error) {
            console.error("Error converting CSV to JSON:", error);
            res.status(500).json({ message: "Failed to read submission data." });
        }
    } else {
        res.json([]);
    }
});

// Admin Download Endpoint (Forces CSV download)
app.get('/admin/download-data', (req, res) => {
    if (fs.existsSync(DATA_FILE)) {
        res.download(DATA_FILE, 'Initiative_Submissions.csv');
    } else {
        res.status(404).send('Submission data not found.');
    }
});

// -----------------------------------------------------
// V. START SERVER (MUST BE CALLED ONLY ONCE)
// -----------------------------------------------------

// FIX 1: This must be the ONLY app.listen() call in the entire file.
app.listen(PORT, () => {
    console.log(`\n=================================================`);
    console.log(`Server is running! Access at: http://localhost:${PORT}`);
    console.log(`Form: http://localhost:${PORT}/`);
    console.log(`Admin Panel: http://localhost:${PORT}/admin.html`);
    console.log(`Data will be stored in: ${DATA_FILE}`);
    console.log(`=================================================\n`);
});