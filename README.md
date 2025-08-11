# Rob For City Council Website

A modern, responsive campaign website for Rob's City Council campaign in Grande Prairie, Alberta.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design inspired by Amazon Prime Video
- **Dark/Light Theme**: Toggle between themes with the sun/moon icon
- **Smooth Navigation**: Single-page application with smooth scrolling
- **Optimized Images**: High-quality visuals that load quickly
- **Accessibility**: Built with accessibility best practices

## Quick Start (Local Development)

1. Clone or download this repository
2. Open `index.html` in your browser
3. Or use a local server: `python -m http.server 8000`

## Deployment to Production Server

### Prerequisites
- Target machine with WSL (Ubuntu/Debian) installed
- Remote access to the target machine

### One-Command Setup

1. **Transfer files** to your target machine via RDP or file sharing
2. **Open WSL terminal** on the target machine
3. **Navigate to the website directory**
4. **Run the setup script:**

```bash
chmod +x deploy.sh
./deploy.sh
```

### Manual Setup (Alternative)

If you prefer to set up manually:

```bash
# Install Node.js (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install dependencies
npm install

# Start the website
npm start
```

## Running the Website

After setup, you have several options:

### Quick Start
```bash
./start-website.sh
```

### NPM Commands
```bash
npm start          # Start with browser open
npm run dev        # Start with live reload (dev mode)
npm run serve      # Start without opening browser
```

### Auto-Start on Boot (Optional)
```bash
sudo systemctl enable rob-website.service
sudo systemctl start rob-website.service
```

## Access URLs

- **Local**: http://localhost:3000
- **Network**: http://[MACHINE-IP]:3000

## File Structure

```
rob-city-council-website/
├── index.html          # Main website file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── images/             # Campaign photos and assets
├── package.json        # Dependencies and scripts
├── deploy.sh           # Automated setup script
├── start-website.sh    # Quick start script
└── README.md           # This file
```

## Customization

### Content Updates
- Edit `index.html` to update text content
- Replace images in the `images/` folder
- Update contact information and events

### Styling Changes
- Modify `styles.css` for visual updates
- Adjust colors, fonts, and layout
- Update responsive breakpoints

### Functionality
- Edit `script.js` for interactive features
- Add new sections or components
- Implement additional JavaScript features

## Support

For technical support or questions about the website setup, refer to the deployment script output or check the console for any error messages.

## License

MIT License - Feel free to modify and use for your own campaigns. 