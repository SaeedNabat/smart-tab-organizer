# Smart Tab Organizer

A powerful Chrome extension that enhances browser tab management with intelligent grouping, inactivity tracking, and save/restore capabilities.

## Features

### 🗂️ Auto-Group Tabs by Domain
- Automatically organizes all open tabs by their website domain
- Displays grouped tabs with domain headers and tab counts
- Click any tab title to instantly switch to that tab
- Clean, organized view of all your open tabs

### ⏰ Inactive Tab Detection
- Tracks tab activity and identifies tabs unused for 30+ minutes
- Shows inactive duration for each tab
- One-click closure of inactive tabs to free up memory
- Helps maintain a clutter-free browsing experience

### 💾 Save & Restore Tab Groups
- Save all current tabs (URLs and titles) with one click
- Restore previously saved tabs anytime
- Persistent storage using Chrome's local storage API
- Perfect for session management and workspace switching

### 🎨 Modern UI
- Clean, responsive popup interface (300px wide)
- Beautiful gradient header and intuitive controls
- Hover effects and smooth animations
- Organized sections for easy navigation

## Installation

### Method 1: Load Unpacked Extension (Developer Mode)

1. **Download or Clone the Extension**
   ```bash
   git clone <repository-url>
   cd smart-tab-organizer
   ```

2. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or click the three-dot menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to the extension folder and select it
   - The extension will be loaded and active

5. **Create Icons (Optional)**
   - The extension references icon files (icon16.png, icon48.png, icon128.png)
   - You can create simple colored squares with the sizes 16x16, 48x48, and 128x128 pixels
   - Or use any icon generator tool to create custom icons

### Method 2: Using Placeholder Icons

If you don't have icon files yet, you can create simple placeholder icons:

1. Create three square PNG images with solid colors:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

2. Place them in the extension root directory

Or use an online icon generator like:
- [Favicon.io](https://favicon.io/)
- [RealFaviconGenerator](https://realfavicongenerator.net/)

## Usage

### Opening the Extension
- Click the extension icon in your Chrome toolbar
- The popup will display with all features

### Managing Tabs

**View Grouped Tabs:**
- All tabs are automatically grouped by domain
- Click any tab title to switch to that tab
- See tab counts for each domain

**Close Inactive Tabs:**
- Check the "Inactive Tabs (30+ min)" section
- See how long each tab has been inactive
- Click "Close" to remove unwanted tabs

**Save Current Session:**
- Click "💾 Save All Tabs" to save all open tabs
- A confirmation alert will appear
- Tabs are saved to local storage

**Restore Previous Session:**
- Click "🔄 Restore Tabs" to reopen saved tabs
- All saved tabs will open in new browser tabs
- Alert confirms successful restoration

## Technical Details

### Permissions Required
- **tabs**: Access and manage browser tabs
- **storage**: Store tab activity data and saved sessions

### Architecture
- **manifest.json**: Extension configuration and permissions
- **popup.html/css**: User interface structure and styling
- **popup.js**: Main logic for tab grouping and UI interactions
- **background.js**: Service worker for tracking tab activity

### Browser Compatibility
- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

### Storage
- Uses `chrome.storage.local` for persistent data
- Stores tab activity timestamps
- Stores saved tab sessions

### Performance
- Lightweight and efficient
- Minimal memory footprint
- Background service worker only tracks essential events
- Periodic cleanup of stale data (every 5 minutes)

## Privacy & Security

- **No External Requests**: All data stays local in your browser
- **No Data Collection**: We don't collect or transmit any user data
- **Local Storage Only**: Tab data is stored in Chrome's local storage
- **Safe URL Handling**: Gracefully handles chrome:// and invalid URLs

## Troubleshooting

**Extension Icon Not Showing:**
- Make sure icon files (icon16.png, icon48.png, icon128.png) exist
- Or temporarily remove icon references from manifest.json

**Tabs Not Grouping:**
- Ensure you have active tabs open
- Reload the extension and try again

**Save/Restore Not Working:**
- Check browser console for errors
- Ensure storage permission is granted
- Try reloading the extension

**Inactive Tabs Not Detected:**
- Wait at least 30 minutes of inactivity
- Make sure background.js is running
- Check chrome://extensions/ to see if service worker is active

## Development

### File Structure
```
smart-tab-organizer/
├── manifest.json       # Extension configuration
├── popup.html         # Popup UI structure
├── popup.css          # Popup styling
├── popup.js           # Popup logic
├── background.js      # Background service worker
├── icon16.png         # 16x16 icon
├── icon48.png         # 48x48 icon
├── icon128.png        # 128x128 icon
└── README.md          # Documentation
```

### Testing
1. Make changes to the code
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test the functionality

### Debugging
- Right-click the extension popup → "Inspect"
- View console logs and debug JavaScript
- Check background service worker logs in chrome://extensions/

## Future Enhancements

Potential features for future versions:
- Custom inactivity threshold settings
- Multiple saved sessions with names
- Tab search and filtering
- Keyboard shortcuts
- Export/import sessions
- Tab statistics and analytics
- Dark mode support
- Customizable themes

## License

This project is open source and available for personal and commercial use.

## Support

For issues, questions, or suggestions:
- Open an issue in the repository
- Check existing documentation
- Review Chrome Extension Developer docs

---

**Enjoy organized, clutter-free browsing! 🚀**
