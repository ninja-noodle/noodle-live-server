#!/usr/bin/env node

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// required external package for user input; messy to just pure nodejs with async and await
const prompt = require('prompt-sync')({ sigint: true });

function chooseHTML(htmlList) {
    const len = htmlList.length;

    console.log('Multiple HTML files found!');
    for (let i = 0; i < len; i++) {
        console.log(`${i + 1}. ${htmlList[i]}`);
    }

    while (true) {
        const input = prompt('Please enter a number: ');
        const choice = Number(input?.trim());

        if (!Number.isInteger(choice) || choice < 1 || choice > len) {
            console.log('Invalid selection! Please enter a valid number from the list.');
        } else {
            return htmlList[choice - 1];
        }
    }
}

function searchAndRetrieve(directory) {
    const workingDirectory = directory;
    let files = [];
    let page = null;

    try {
        files = fs.readdirSync(workingDirectory);
    } catch (err) {
        // files reading error handling
        console.error(`Error reading directory (${workingDirectory}); Error: ${err}`);
        return;
    }

    // no files error handling
    if (files.length <= 0) {
        console.error(`Error reading directory (${workingDirectory}); Error: No files or folders inside.`);
        return;
    }

    const htmlFiles = files.filter(file =>
        path.extname(file).toLowerCase() === '.html'
    );

    if (htmlFiles.length == 0) {
        console.error(`Error reading directory (${workingDirectory}); Error: No HTML file inside to render.`);
        return;
    } else if (htmlFiles.length > 1) {
        page = chooseHTML(htmlFiles);
    } else {
        page = htmlFiles[0];
    }

    fullPath = path.join(workingDirectory, page);
    return fullPath;
}

// ======================================================

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};



function main() {
    const rootDir = process.cwd();
    const htmlFilePath = searchAndRetrieve(rootDir);

    const server = http.createServer((req, res) => {
        const cleanUrl = req.url.split('?')[0];
        const filePath = cleanUrl === '/'
            ? htmlFilePath
            : path.join(rootDir, cleanUrl);

        // block requests trying to access files outside root directory
        if (!filePath.startsWith(rootDir)) {
            res.writeHead(403, { 'Content-Type': 'text/plain' });
            return res.end('403 Forbidden');
        }

        // return 404 if file doesn't exist or is a folder
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Not Found');
        }

        // determine Content-Type from file extension
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream'; // if ext not exist in mime_type, uses the generic binary file type

        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });

    // ============== Creating port ==============
    let port = 3000;

    function startServer(currentPort) {
        server.listen(currentPort);
    }

    server.on('listening', () => {
        console.log(`Server running at http://localhost:${port}`);
    });

    // Unavailable port error handling
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.log(`Port ${port} is busy. Trying another port...`);
            port++;
            startServer(port);
        } else {
            throw err;
        }
    });

    startServer(port);
}

main();

