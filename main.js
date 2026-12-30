const {app, BrowserWindow, ipcMain, screen, desktopCapturer, shell} = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow () {
  const win = new BrowserWindow({
    webPreferences: {
      contextIsolation: false,
      nodeIntegration: true
    },
    frame: false,
  });

  
  win.loadFile('index.html');

  ipcMain.on("capture-screen", async() => {
    const screenSize = screen.getPrimaryDisplay().workAreaSize;
    const screens = await desktopCapturer.getSources({ 
        types: ['screen'], 
        thumbnailSize: { 
            width: screenSize.width, 
            height: screenSize.height }
    });

    const img = screens[0].thumbnail.toPNG();
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    const filename = `screenshot-${timestamp}.png`;
    const filePath = path.join(__dirname, filename);

    fs.writeFile(filePath, img, (err) => {
        shell.openExternal(`file://${filePath}`);
    });

  });
}

app.whenReady().then(createWindow);

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit();
//   }
// });

//"start": "nodemon --ext js,css,html --exec electron .",