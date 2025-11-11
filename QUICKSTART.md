# Quick Start Guide

## Testing Your Extension Locally

### Step 1: Install Dependencies
```bash
cd /Users/KATHEESKUMAR/Documents/Developer/JavaScript/VSCODE_FLEX
npm install
```

### Step 2: Test in VS Code
1. Open this folder in VS Code
2. Press **F5** (or Run → Start Debugging)
3. A new VS Code window will open with your extension loaded

### Step 3: Create Configuration File (Important!)
**The upload button only appears when `upload-runner.json` exists in your workspace.**

In the test window that opened, create `upload-runner.json` in your test workspace:
```json
{
  "pythonPath": "python3",
  "scriptPath": "upload_script.py"
}
```

Once you create this file, the upload icon will appear in the status bar!

### Step 4: Customize Your Python Script
Edit `upload_script.py` to add your custom upload logic:
```python
def main():
    # Add your code here
    # Upload to cloud, FTP, API, etc.
    print("Your custom upload logic!")
    return 0
```

## Publishing to Marketplace

### Prerequisites
```bash
# Install vsce globally
npm install -g @vscode/vsce
```

### Step 1: Create Publisher Account
1. Go to https://marketplace.visualstudio.com/manage
2. Sign in with Microsoft account
3. Create a new publisher
4. Note your publisher ID

### Step 2: Get Personal Access Token
1. Go to https://dev.azure.com
2. Create an organization (if needed)
3. User Settings → Personal Access Tokens
4. Create token with "Marketplace (Manage)" scope
5. Save the token securely

### Step 3: Update package.json
```json
{
  "publisher": "your-publisher-id-here"
}
```

### Step 4: Add Icon (Recommended)
Add a 128x128 PNG icon as `icon.png`

### Step 5: Package and Publish
```bash
# Login (first time only)
vsce login your-publisher-id

# Package extension
vsce package

# Test the .vsix file locally
# Then publish
vsce publish
```

## Common Commands

```bash
# Install dependencies
npm install

# Test extension (opens new VS Code window)
# Press F5 in VS Code

# Package extension
vsce package

# Publish extension
vsce publish

# Update and publish with version bump
vsce publish patch  # 1.0.0 → 1.0.1
vsce publish minor  # 1.0.0 → 1.1.0
vsce publish major  # 1.0.0 → 2.0.0
```

## Customization

### Change Icon or Text
Edit `extension.js`:
```javascript
// Change the status bar icon
statusBarItem.text = "$(cloud-upload) Upload";
```

### Change Command Name
Update in both `package.json` and `extension.js`

### Modify Configuration File Name
In `extension.js`, change:
```javascript
const CONFIG_FILE_NAME = 'upload-runner.json';
```

## Troubleshooting

**Upload button doesn't appear:**
- ✅ Ensure `upload-runner.json` exists in workspace root
- ✅ Check file name spelling (case-sensitive)
- ✅ Verify a folder is open (not just files)
- ✅ Reload window: Ctrl+Shift+P → "Developer: Reload Window"
- ✅ Check Debug Console for errors

**Python script fails:**
- ✅ Verify Python is installed: `python3 --version`
- ✅ Check `scriptPath` in `upload-runner.json`
- ✅ Use absolute paths if relative paths don't work
- ✅ Look at error messages in VS Code notifications

**Configuration file errors:**
- ✅ Validate JSON syntax (no trailing commas!)
- ✅ Use double quotes, not single quotes
- ✅ Check the file is in workspace root

**Can't publish:**
- ✅ Verify publisher ID matches your marketplace account
- ✅ Check that PAT hasn't expired
- ✅ Ensure all required fields in package.json are filled

## Next Steps

1. ✅ Test the extension locally
2. ✅ Customize the Python script
3. ✅ Add your own icon
4. ✅ Update publisher in package.json
5. ✅ Package the extension
6. ✅ Publish to marketplace
7. 🎉 Share with the world!

## Resources

- [VS Code Extension API](https://code.visualstudio.com/api)
- [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)
- [Marketplace Management](https://marketplace.visualstudio.com/manage)

