# AllSafe Cybersecurity Browser Extension

A browser extension that helps users inspect suspicious links before clicking on them.

## Features

- Popup interface for checking URL safety
- Context menu integration to check links directly from right-click
- Visual notifications for link safety results
- Example URLs for testing

## Installation

1. Build the extension:
   ```bash
   pnpm build
   ```

2. Load the extension in your browser:
   - Chrome/Edge: Go to `chrome://extensions`, enable "Developer mode", click "Load unpacked", and select the `dist` folder
   - Firefox: Go to `about:debugging`, click "This Firefox", click "Load Temporary Add-on", and select the `manifest.json` file

## Usage

### Popup Interface
1. Click the extension icon in your browser toolbar
2. Enter a URL in the input field or click "Check Current Tab" to analyze the current page
3. View the safety result in the popup

### Context Menu
1. Right-click on any link on a webpage
2. Select "Check Link Safety with AllSafe" from the context menu
3. View the safety result as a notification on the page

## Security Logic (Demo)

This extension uses simple heuristics to determine URL safety:
- URLs containing "phishing", "malware", or "scam" are flagged as suspicious
- URLs not starting with "https://" are flagged as suspicious
- All other URLs are considered safe

In a production environment, this would connect to actual security APIs and databases.