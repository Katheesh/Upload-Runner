const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

let statusBarItem;
let configWatcher;
const CONFIG_FILE_NAME = 'upload-runner.json';

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('Upload Runner extension is now active');

    // Create status bar item with upload icon
    statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    
    // Set upload icon (using codicon)
    statusBarItem.text = "$(cloud-upload) Upload";
    statusBarItem.tooltip = "Click to run upload script";
    statusBarItem.command = "upload-runner.runUpload";

    // Check if configuration file exists and show/hide button accordingly
    updateStatusBarVisibility();

    // Watch for changes to the workspace
    const workspaceWatcher = vscode.workspace.onDidChangeWorkspaceFolders(() => {
        updateStatusBarVisibility();
    });

    // Watch for file changes (creation/deletion of upload-runner.json)
    configWatcher = vscode.workspace.createFileSystemWatcher(
        `**/${CONFIG_FILE_NAME}`,
        false, // ignoreCreateEvents
        true,  // ignoreChangeEvents (we only care about create/delete)
        false  // ignoreDeleteEvents
    );

    configWatcher.onDidCreate(() => {
        updateStatusBarVisibility();
    });

    configWatcher.onDidDelete(() => {
        updateStatusBarVisibility();
    });

    // Register command
    let disposable = vscode.commands.registerCommand('upload-runner.runUpload', function () {
        runPythonScript();
    });

    context.subscriptions.push(disposable);
    context.subscriptions.push(statusBarItem);
    context.subscriptions.push(workspaceWatcher);
    context.subscriptions.push(configWatcher);
}

/**
 * Check if upload-runner.json exists and show/hide status bar accordingly
 */
function updateStatusBarVisibility() {
    const configPath = getConfigFilePath();
    
    if (configPath && fs.existsSync(configPath)) {
        statusBarItem.show();
        console.log(`Upload Runner: Configuration found at ${configPath}`);
    } else {
        statusBarItem.hide();
        console.log('Upload Runner: No configuration file found. Button hidden.');
    }
}

/**
 * Get the path to upload-runner.json if it exists
 */
function getConfigFilePath() {
    if (!vscode.workspace.workspaceFolders || vscode.workspace.workspaceFolders.length === 0) {
        return null;
    }

    // Check the first workspace folder
    const workspaceFolder = vscode.workspace.workspaceFolders[0].uri.fsPath;
    const configPath = path.join(workspaceFolder, CONFIG_FILE_NAME);
    
    return configPath;
}

/**
 * Load configuration from upload-runner.json
 */
function loadConfig() {
    const configPath = getConfigFilePath();
    
    if (!configPath || !fs.existsSync(configPath)) {
        vscode.window.showErrorMessage(`Configuration file not found: ${CONFIG_FILE_NAME}`);
        return null;
    }

    try {
        const configContent = fs.readFileSync(configPath, 'utf8');
        const config = JSON.parse(configContent);
        return config;
    } catch (error) {
        vscode.window.showErrorMessage(`Error reading ${CONFIG_FILE_NAME}: ${error.message}`);
        return null;
    }
}

function runPythonScript() {
    // Load configuration from upload-runner.json
    const config = loadConfig();
    
    if (!config) {
        return;
    }

    const pythonPath = config.pythonPath || 'python3';
    let scriptPath = config.scriptPath || '';

    // If scriptPath is relative, resolve it relative to workspace folder
    if (scriptPath && !path.isAbsolute(scriptPath)) {
        const workspaceFolder = vscode.workspace.workspaceFolders[0].uri.fsPath;
        scriptPath = path.join(workspaceFolder, scriptPath);
    }

    // If no script path is provided, use the bundled script
    if (!scriptPath || scriptPath.trim() === '') {
        scriptPath = path.join(__dirname, 'upload_script.py');
    }

    // Verify the script exists
    if (!fs.existsSync(scriptPath)) {
        vscode.window.showErrorMessage(`Python script not found: ${scriptPath}`);
        return;
    }

    // Get the workspace folder if available
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || process.cwd();

    // Create or reuse a terminal
    const terminalName = 'Upload Runner';
    let terminal = vscode.window.terminals.find(t => t.name === terminalName);
    
    if (!terminal) {
        terminal = vscode.window.createTerminal({
            name: terminalName,
            cwd: workspaceFolder
        });
    }

    // Show the terminal
    terminal.show(true); // true = preserve focus on the terminal

    // Execute the Python script in the terminal
    const command = `"${pythonPath}" "${scriptPath}"`;
    terminal.sendText(command);

    vscode.window.showInformationMessage('Upload script started in terminal');
}

function deactivate() {
    if (statusBarItem) {
        statusBarItem.dispose();
    }
}

module.exports = {
    activate,
    deactivate
};

