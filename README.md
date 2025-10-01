# Explorer Tools for macOS

**Explorer Tools for macOS** is a powerful VS Code extension designed exclusively for macOS users. It enhances the File Explorer context menu with essential file and folder operations, and **automatically copies the path to your clipboard** with every action.

![Explorer Tools Demo](./media/demo.gif)

## 🎯 Key Features

### ✨ Automatic Path Copying
**Every command automatically copies the full file/folder path to your clipboard** - a critical productivity feature!

### 🗂️ Open in Finder

Opens the selected file or folder in macOS Finder:
- Opens Finder at the exact location
- **Automatically copies the full path to clipboard**
- Works with both files and folders

### 💻 Open Terminal Here

Opens a terminal at the selected location:
- Opens VS Code's integrated terminal
- Terminal is named `Terminal: <folder-name>` for easy identification
- **Automatically copies the directory path to clipboard**
- For files: opens terminal in the parent directory
- For folders: opens terminal in the folder itself

### 🪟 Open New Window Here

Opens a new VS Code window focused on the selected directory:
- Always opens in a **new window** (not a tab)
- **Automatically copies the directory path to clipboard**
- For files: opens the parent directory
- For folders: opens the folder itself
- Works seamlessly with multi-root workspaces

## 🍎 macOS Exclusive

This extension is designed and optimized exclusively for macOS. It will not function on Windows or Linux systems.

## How It Works

```
┌─────────────────────────────────────────┐
│  Right-click file/folder in Explorer    │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│  Context Menu appears with 3 options:   │
│  • Open in Finder (Copy Path)           │
│  • Open Terminal Here (Copy Path)       │
│  • Open New Window Here (Copy Path)     │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│  Action executes + Path copied! 📋      │
└─────────────────────────────────────────┘
```

## Installation

### From VSIX (Manual)

1. Download the `.vsix` file from releases
2. Open VS Code
3. Go to Extensions view (`Ctrl+Shift+X` / `Cmd+Shift+X`)
4. Click `...` (More Actions) → `Install from VSIX...`
5. Select the downloaded file

### From Marketplace (When Published)

1. Open VS Code
2. Go to Extensions view (`Cmd+Shift+X`)
3. Search for "Explorer Tools for macOS"
4. Click **Install**

**Note**: This extension requires macOS and will not install on Windows or Linux.

## Usage

1. Open the **Explorer** view in VS Code (left sidebar)
2. **Right-click** on any file or folder
3. Select one of the new commands:
   - **Open in Finder (Copy Path)**
   - **Open Terminal Here (Copy Path)**
   - **Open New Window Here (Copy Path)**

### Example Scenarios

**Scenario 1**: You're working on `src/components/Button.tsx` and want to see it in Finder
- Right-click on `Button.tsx`
- Select **Open in Finder (Copy Path)**
- Finder opens with `Button.tsx` selected
- Full path is automatically copied to clipboard! 📋

**Scenario 2**: You need a terminal in the `tests` folder
- Right-click on the `tests` folder
- Select **Open Terminal Here (Copy Path)**
- A new terminal named `Terminal: tests` opens with `cwd` set to `/path/to/project/tests`
- Directory path is automatically copied to clipboard! 📋

**Scenario 3**: You want to open a separate VS Code window for the `backend` folder
- Right-click on the `backend` folder
- Select **Open New Window Here (Copy Path)**
- A new VS Code window opens with `backend` as the workspace root
- Directory path is automatically copied to clipboard! 📋

## Platform Support

| Platform | Supported | Notes |
|----------|-----------|-------|
| macOS    | ✅ Yes    | Full support - designed specifically for macOS |
| Windows  | ❌ No     | Extension will not install |
| Linux    | ❌ No     | Extension will not install |

## Edge Cases & Special Handling

✅ **Automatic clipboard copy**: Every action copies the path to clipboard  
✅ **Paths with spaces**: Properly escaped and quoted  
✅ **Symbolic links**: Resolved correctly  
✅ **Multi-root workspaces**: Full support  
✅ **Files vs Folders**: Intelligently handled (files use parent directory for terminal/window)  
✅ **URI handling**: Uses VS Code's `vscode.Uri` for proper path resolution

## Requirements

- **OS**: macOS only (darwin)
- **VS Code**: Version 1.90.0 or higher

## Development

### Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher

### Setup

```bash
# Clone the repository
git clone https://github.com/your-username/explorer-tools-macos.git
cd explorer-tools-macos

# Install dependencies
npm install

# Compile TypeScript
npm run compile
```

### Running & Debugging

1. Open the project in VS Code
2. Press `F5` to launch the Extension Development Host
3. In the new VS Code window, test the extension features
4. Use `npm run watch` to auto-compile on changes

### Building

```bash
# Compile TypeScript
npm run compile

# Run linter
npm run lint

# Run tests
npm test

# Package extension
npm run package
# This creates explorer-tools-0.0.1.vsix
```

### Project Structure

```
explorer-tools-macos/
├── .vscode/              # VS Code workspace configuration
│   ├── launch.json       # Debugger configuration
│   ├── tasks.json        # Build tasks
│   └── extensions.json   # Recommended extensions
├── media/                # Images and GIFs
│   ├── demo.gif          # Demo animation
│   └── icon.png          # Extension icon
├── src/                  # Source code
│   ├── extension.ts      # Main extension file (macOS only)
│   └── test/             # Test files
│       ├── runTest.ts    # Test runner
│       └── suite/        # Test suites
│           └── extension.test.ts
├── out/                  # Compiled JavaScript (generated)
├── .eslintrc.json        # ESLint configuration
├── .gitignore            # Git ignore rules
├── CHANGELOG.md          # Version history
├── LICENSE               # MIT License
├── package.json          # Extension manifest
├── README.md             # This file
└── tsconfig.json         # TypeScript configuration
```

## Testing

Run the test suite:

```bash
npm test
```

The test suite validates:
- ✅ Extension activation
- ✅ Command registration
- ✅ Command execution without errors
- ✅ Platform detection

## Troubleshooting

### Extension won't install

**Problem**: Cannot install on Windows or Linux

**Solution**: This extension is macOS-exclusive. It will only install on macOS systems.

### Path not copied to clipboard

**Problem**: Clipboard doesn't contain the path after using a command

**Solution**: 
- Check macOS clipboard permissions for VS Code
- Try using the command again
- Check VS Code's output panel for errors

### Terminal doesn't open with correct directory

**Problem**: Terminal opens in wrong location

**Solution**: 
- Ensure the file/folder exists and is accessible
- Check VS Code's integrated terminal settings
- Try reloading VS Code (`Developer: Reload Window`)

### Finder doesn't open

**Problem**: "Open in Finder" doesn't work

**Solution**:
- Ensure the file/folder exists
- Check macOS permissions
- Try opening Finder manually to verify it's working

### Commands don't appear in context menu

**Problem**: Right-click menu doesn't show new options

**Solution**:
- Reload VS Code window (`Developer: Reload Window`)
- Ensure extension is enabled in Extensions view
- Verify you're running on macOS

## Checklist ✅

Before using or publishing this extension, verify:

- [x] Extension restricted to macOS only
- [x] All commands copy path to clipboard automatically
- [x] Menus appear for both files and folders
- [x] macOS opens in Finder correctly
- [x] Terminal opens with correct `cwd`
- [x] Terminal is properly named (`Terminal: <name>`)
- [x] New VS Code window opens in correct directory
- [x] Paths with spaces are handled correctly
- [x] Works with multi-root workspaces
- [x] Success messages indicate clipboard copy
- [x] Build completes without errors (`npm run compile`)
- [x] Linting passes (`npm run lint`)
- [x] Tests pass (`npm test`)
- [x] Package builds successfully (`npm run package`)

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards

- Use TypeScript
- Follow existing code style
- Add JSDoc comments for functions
- Include tests for new features
- Update README for user-facing changes

## License

This extension is licensed under the [MIT License](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history.

## Support

If you encounter issues or have suggestions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [GitHub Issues](https://github.com/your-username/explorer-tools-macos/issues)
3. Create a new issue with:
   - Your macOS version
   - VS Code version
   - Steps to reproduce
   - Expected vs actual behavior

## Credits

Created with ❤️ for the macOS + VS Code community.

---

**Enjoy enhanced Explorer functionality with automatic clipboard copy!** 🚀 📋

