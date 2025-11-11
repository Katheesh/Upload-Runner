# Upload Runner - Usage Guide

## 🎯 How It Works

The Upload Runner extension adds a smart upload button to your VS Code status bar that executes Python scripts. The button **only appears when you have a configuration file** in your workspace.

## 📋 Quick Setup

### 1. Install the Extension

Install from the VSIX file:
- Open VS Code
- Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
- Click "..." → Install from VSIX
- Select `upload-runner-1.0.0.vsix`

### 2. Open Your Project

Open any folder/workspace in VS Code where you want to use the upload functionality.

### 3. Create Configuration File

Create a file named **`upload-runner.json`** in your workspace root:

```json
{
  "pythonPath": "python3",
  "scriptPath": "my_upload_script.py"
}
```

**As soon as you save this file, the upload button (📤) will appear in the status bar!**

### 4. Create Your Python Script

Create the Python script referenced in your config:

```python
#!/usr/bin/env python3
import sys

def main():
    print("Starting upload process...")
    
    # Your custom upload logic here
    # Examples:
    # - Upload files to cloud storage
    # - Deploy to FTP server
    # - Push to CDN
    # - Run custom automation
    
    print("Upload completed successfully!")
    return 0

if __name__ == "__main__":
    sys.exit(main())
```

### 5. Click and Run!

Click the upload button in the status bar. The extension will:
- ✅ Read your configuration
- ✅ Execute your Python script
- ✅ Show progress notification
- ✅ Display output
- ✅ Show success/error messages

## 🔧 Configuration Options

### `pythonPath` (optional)

Path to your Python executable.

**Examples:**
```json
"pythonPath": "python3"                           // Default
"pythonPath": "python"                            // Alternative
"pythonPath": "/usr/local/bin/python3.11"        // Specific version
"pythonPath": ".venv/bin/python"                 // Virtual environment
"pythonPath": "C:\\Python311\\python.exe"        // Windows
```

### `scriptPath` (required)

Path to your Python script (relative to workspace root or absolute).

**Examples:**
```json
"scriptPath": "upload.py"                        // In workspace root
"scriptPath": "scripts/upload.py"                // In subdirectory
"scriptPath": "deploy/production/upload.py"      // Nested folder
"scriptPath": "/home/user/scripts/upload.py"    // Absolute path
```

## 🎨 Button Behavior

### When Does the Button Appear?

The upload button appears **ONLY** when:
- ✅ You have a folder/workspace open in VS Code
- ✅ `upload-runner.json` exists in the workspace root folder
- ✅ The extension is installed and enabled

### When Does the Button Disappear?

The button disappears when:
- ❌ You close the workspace
- ❌ You delete `upload-runner.json`
- ❌ You move `upload-runner.json` to a subdirectory

### Dynamic Updates

The button automatically appears/disappears as you:
- Create or delete the config file
- Open or close workspaces
- Switch between projects

**No need to reload VS Code!** The extension watches for changes automatically.

## 📁 Project Structure Examples

### Example 1: Simple Setup
```
my-project/
├── upload-runner.json       ← Configuration
├── upload_script.py          ← Your script
└── files/
    └── data.txt
```

**Configuration:**
```json
{
  "pythonPath": "python3",
  "scriptPath": "upload_script.py"
}
```

### Example 2: Organized Structure
```
my-project/
├── upload-runner.json       ← Configuration
├── scripts/
│   └── upload.py            ← Your script
├── src/
│   └── app.js
└── dist/
```

**Configuration:**
```json
{
  "pythonPath": "python3",
  "scriptPath": "scripts/upload.py"
}
```

### Example 3: With Virtual Environment
```
my-project/
├── upload-runner.json       ← Configuration
├── .venv/                   ← Virtual environment
│   └── bin/python
└── deploy/
    └── upload.py            ← Your script
```

**Configuration:**
```json
{
  "pythonPath": ".venv/bin/python",
  "scriptPath": "deploy/upload.py"
}
```

## 🚀 Use Cases

### 1. Deploy Static Files
```python
#!/usr/bin/env python3
import os
import shutil

def main():
    print("Deploying static files...")
    shutil.copytree('dist', '/var/www/html', dirs_exist_ok=True)
    print("Deployment complete!")
    return 0
```

### 2. Upload to AWS S3
```python
#!/usr/bin/env python3
import boto3
from pathlib import Path

def main():
    print("Uploading to S3...")
    s3 = boto3.client('s3')
    
    for file in Path('dist').glob('**/*'):
        if file.is_file():
            s3.upload_file(str(file), 'my-bucket', str(file))
            print(f"Uploaded {file}")
    
    print("Upload complete!")
    return 0
```

### 3. FTP Deployment
```python
#!/usr/bin/env python3
from ftplib import FTP
import os

def main():
    print("Connecting to FTP...")
    
    ftp = FTP('ftp.example.com')
    ftp.login('username', 'password')
    ftp.cwd('/public_html')
    
    for file in os.listdir('dist'):
        with open(f'dist/{file}', 'rb') as f:
            ftp.storbinary(f'STOR {file}', f)
            print(f"Uploaded {file}")
    
    ftp.quit()
    print("Upload complete!")
    return 0
```

### 4. Build and Upload
```python
#!/usr/bin/env python3
import subprocess

def main():
    print("Building project...")
    subprocess.run(['npm', 'run', 'build'], check=True)
    
    print("Uploading build...")
    subprocess.run(['rsync', '-avz', 'dist/', 'user@server:/var/www/'], check=True)
    
    print("Deployment complete!")
    return 0
```

## ❓ Troubleshooting

### Button Not Appearing?

1. **Check config file exists**
   ```bash
   # In your workspace root
   ls upload-runner.json
   ```

2. **Check file name spelling**
   - Must be exactly: `upload-runner.json`
   - Case-sensitive!
   - No extra spaces

3. **Check file location**
   - Must be in workspace root
   - Not in a subdirectory

4. **Reload VS Code**
   - Press F1 → "Developer: Reload Window"

### Script Not Running?

1. **Check Python installation**
   ```bash
   python3 --version
   ```

2. **Check script path**
   - Verify the file exists
   - Check path in `upload-runner.json`

3. **Check script permissions** (Linux/Mac)
   ```bash
   chmod +x your_script.py
   ```

4. **View errors**
   - Check VS Code notifications
   - Open Debug Console (Help → Toggle Developer Tools)

### Configuration Errors?

1. **Validate JSON syntax**
   - No trailing commas
   - Use double quotes, not single
   - Valid JSON structure

2. **Example valid config:**
   ```json
   {
     "pythonPath": "python3",
     "scriptPath": "upload.py"
   }
   ```

## 💡 Tips & Best Practices

1. **Use version control for config**
   - Commit `upload-runner.json` to Git
   - Share configuration with team

2. **Keep sensitive data secure**
   - Don't hardcode credentials in scripts
   - Use environment variables
   - Use `.env` files (add to `.gitignore`)

3. **Add error handling**
   ```python
   try:
       # Your upload logic
       upload_files()
   except Exception as e:
       print(f"Error: {e}", file=sys.stderr)
       return 1
   ```

4. **Print progress updates**
   ```python
   print("Step 1: Preparing files...")
   print("Step 2: Connecting to server...")
   print("Step 3: Uploading...")
   print("Complete!")
   ```

5. **Different configs for different projects**
   - Each workspace can have its own `upload-runner.json`
   - Perfect for multi-project setups

## 📚 Additional Resources

- **Full Documentation**: See `README.md`
- **Configuration Schema**: See `CONFIG_SCHEMA.md`
- **Quick Start**: See `QUICKSTART.md`
- **Changelog**: See `CHANGELOG.md`

## 🤝 Support

If you encounter issues:
1. Check this guide first
2. Review the troubleshooting section
3. Check the Debug Console for errors
4. Verify your configuration is valid JSON

## 🎉 Enjoy!

Once set up, you have instant access to run your upload scripts with a single click. Perfect for:
- 🚀 Quick deployments
- 📦 File uploads
- 🔄 Automation tasks
- 🛠️ Custom workflows

Happy uploading! 📤

