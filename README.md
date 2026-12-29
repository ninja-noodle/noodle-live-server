# Noodle Live Server 🍜

A lightweight local server CLI built with Node.js. Run it inside any project folder and it finds your HTML file, serves your static assets, and starts listening on `localhost` without needing a heavy setup.

## What it does

- scans the current working directory for `.html` files.
- if there is more than one HTML file, lets you pick which one to serve right in the terminal.
- serves CSS, JS, JSON, images, SVGs, and favicons with the right `Content-Type` headers.
- blocks requests trying to escape the current root directory (returns `403`).
- returns `404` for missing files or folder paths.
- starts on port `3000` and automatically tries the next port if it's already in use.

## Install
- make sure you have Node.js installed
- run the command below in your terminal
```bash
npm i noodle-live-server
```
For global installation, run
```bash
npm i noodle-live-server
```
OR
download and run once without actually saving to your machine
```bash
npx noodle-live-server
```

## Usage
Open a terminal inside any project folder (with at least one html file) and run
```bash
noodle-live-server
```
or
```bash
noodle
```

It should detect all html files inside that folder, and start the server.

___

Dependencies: `prompt-sync`

## Future Updates
- Auto-refresh the browser when the served HTML file is edited and saved.
- Automatically open the local server URL in the default browser on startup.

