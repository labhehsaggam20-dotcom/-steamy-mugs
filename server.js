const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8000;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Determine the file path
    let filePath = req.url === '/' || req.url === '' ? './index.html' : '.' + req.url;
    
    // Clean and resolve path
    filePath = path.resolve(__dirname, filePath);
    
    // Security check to ensure requested path is inside the project directory
    if (!filePath.startsWith(__dirname)) {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'text/plain');
        res.end('403 Forbidden');
        return;
    }
    
    // Check if path is a directory, if so serve index.html inside it
    fs.stat(filePath, (err, stats) => {
        if (!err && stats.isDirectory()) {
            filePath = path.join(filePath, 'index.html');
        }
        
        fs.readFile(filePath, (err, content) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    // File not found
                    res.statusCode = 404;
                    res.setHeader('Content-Type', 'text/html; charset=utf-8');
                    res.end('<h1>404 Not Found</h1><p>The requested URL was not found on this server.</p>');
                } else {
                    // Server error
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end(`500 Internal Server Error: ${err.code}`);
                }
            } else {
                // Success
                const ext = path.extname(filePath).toLowerCase();
                const contentType = MIME_TYPES[ext] || 'application/octet-stream';
                
                res.statusCode = 200;
                res.setHeader('Content-Type', contentType);
                res.end(content);
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
    console.log(`Serving files from: ${__dirname}`);
    console.log('Press Ctrl+C to stop the server.');
});
