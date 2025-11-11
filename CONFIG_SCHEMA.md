# upload-runner.json Configuration Schema

The `upload-runner.json` file must be present in your workspace root folder for the upload button to appear in the status bar.

## File Location

Place this file in the root of your workspace:
```
/your-project/
├── upload-runner.json  ← Configuration file
├── your_script.py      ← Your custom Python script (optional)
└── other files...
```

## Configuration Options

### Basic Configuration

```json
{
  "pythonPath": "python3",
  "scriptPath": "upload_script.py"
}
```

### Configuration Fields

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `pythonPath` | string | No | `"python3"` | Path to Python executable. Can be `python`, `python3`, or an absolute path like `/usr/bin/python3` |
| `scriptPath` | string | No | bundled script | Path to your Python script. Can be relative to workspace or absolute path |

## Examples

### Example 1: Basic Configuration (Default Python)
```json
{
  "pythonPath": "python3",
  "scriptPath": "my_upload_script.py"
}
```

### Example 2: Custom Python Installation
```json
{
  "pythonPath": "/usr/local/bin/python3.11",
  "scriptPath": "scripts/upload.py"
}
```

### Example 3: Windows Configuration
```json
{
  "pythonPath": "C:\\Python311\\python.exe",
  "scriptPath": "scripts\\upload.py"
}
```

### Example 4: Virtual Environment
```json
{
  "pythonPath": ".venv/bin/python",
  "scriptPath": "deploy/upload.py"
}
```

### Example 5: Minimal Configuration
```json
{
  "scriptPath": "upload.py"
}
```
Note: Uses default `python3` for execution.

### Example 6: Absolute Paths
```json
{
  "pythonPath": "/usr/bin/python3",
  "scriptPath": "/home/user/scripts/upload.py"
}
```

## Path Resolution

### Relative Paths
Relative paths in `scriptPath` are resolved relative to your workspace folder:
- `"scriptPath": "upload.py"` → `/workspace/upload.py`
- `"scriptPath": "scripts/upload.py"` → `/workspace/scripts/upload.py`

### Absolute Paths
Absolute paths are used as-is:
- `"scriptPath": "/home/user/upload.py"` → `/home/user/upload.py`
- `"scriptPath": "C:\\scripts\\upload.py"` → `C:\scripts\upload.py`

## Behavior

1. **Button Visibility**: The upload button appears in the status bar ONLY when `upload-runner.json` exists in the workspace root
2. **Auto-Detection**: When you create or delete the config file, the button automatically appears or disappears
3. **Error Handling**: If the config file has invalid JSON, an error message will be shown when you click the upload button
4. **Default Values**: If fields are omitted, sensible defaults are used

## Creating Your Configuration

1. Create `upload-runner.json` in your workspace root
2. Add your configuration (see examples above)
3. Save the file
4. The upload button will appear automatically in the status bar

## Testing Your Configuration

1. Create the config file
2. Verify the upload button appears
3. Click the button to test
4. Check the output for any errors

## Common Issues

### Button Not Appearing
- ✅ Check that `upload-runner.json` is in the workspace root (not a subdirectory)
- ✅ Verify the file name is exactly `upload-runner.json`
- ✅ Try reloading the VS Code window

### Script Not Found Error
- ✅ Check that `scriptPath` points to an existing file
- ✅ If using relative path, ensure it's relative to workspace root
- ✅ Verify file permissions (should be readable)

### Python Not Found Error
- ✅ Verify Python is installed: run `python3 --version` in terminal
- ✅ Use absolute path to Python executable
- ✅ Check that the Python path is correct for your OS

