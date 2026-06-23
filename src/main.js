const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const http = require('http');

let mainWindow;

// AI helper function
async function askAI(prompt) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            model: "Qwen2.5-Coder-14B-Instruct-abliterated:latest",
            messages: [
                { role: "system", content: "You are a 3D modeling assistant. Help with character creation, poses, animations, and rigging suggestions." },
                { role: "user", content: prompt }
            ],
            options: { temperature: 0.7, num_predict: 200 }
        });

        const req = http.request({
            hostname: 'localhost',
            port: 11434,
            path: '/api/chat',
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': data.length }
        }, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    resolve(json.message?.content || 'No response');
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', () => resolve('AI not available - using default poses'));
        req.write(data);
        req.end();
    });
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        webPreferences: { nodeIntegration: false, contextIsolation: true },
        icon: path.join(__dirname, 'icon.png')
    });

    mainWindow.loadFile(path.join(__dirname, 'index.html'));

    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

// Handle AI requests from renderer
ipcMain.handle('ask-ai', async (event, prompt) => {
    return await askAI(prompt);
});

// Handle export requests
ipcMain.handle('export-model', async (event, data) => {
    const fs = require('fs');
    const exportPath = path.join(app.getPath('documents'), 'ModelCraft', 'exports');
    fs.mkdirSync(exportPath, { recursive: true });
    const filename = `character_${Date.now()}.json`;
    fs.writeFileSync(path.join(exportPath, filename), JSON.stringify(data, null, 2));
    return { success: true, path: path.join(exportPath, filename) };
});
