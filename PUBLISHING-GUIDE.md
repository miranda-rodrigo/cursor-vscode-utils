# Quick Publishing Guide - Explorer Tools for macOS

## Pre-requisites Checklist

Before publishing, ensure:

- [ ] You are on a macOS machine
- [ ] You have a Microsoft/Azure account
- [ ] Node.js and npm are installed
- [ ] You have reviewed all changes

---

## Step-by-Step Publishing Process

### 1. Create Visual Studio Marketplace Publisher Account

1. Go to https://marketplace.visualstudio.com/manage
2. Click "Create a new publisher"
3. Fill in the details:
   - **Publisher ID**: Choose a unique identifier (e.g., `your-name` or `your-company`)
   - **Display Name**: Your public name
   - **Description**: Brief description about you/your company
4. Save the publisher ID - you'll need it!

---

### 2. Update package.json with Your Publisher Name

Open `/workspace/package.json` and update line 6:

**BEFORE:**
```json
"publisher": "your-publisher-name",
```

**AFTER:**
```json
"publisher": "YOUR-ACTUAL-PUBLISHER-ID",
```

Replace `YOUR-ACTUAL-PUBLISHER-ID` with the publisher ID from step 1.

---

### 3. Create Personal Access Token (PAT)

1. Go to https://dev.azure.com/
2. Click on your profile icon (top right) → **Security**
3. Click **+ New Token**
4. Configure the token:
   - **Name**: "VS Code Marketplace Publishing"
   - **Organization**: Select "All accessible organizations"
   - **Expiration**: Choose your preferred duration (90 days recommended)
   - **Scopes**: Select **Custom defined**
     - Scroll down to **Marketplace**
     - Check **Manage** (this includes Acquire, Publish)
5. Click **Create**
6. **IMPORTANT**: Copy the token immediately and save it securely
   - You won't be able to see it again!
   - Store it in a password manager or secure note

---

### 4. Install VS Code Extension Manager (vsce)

Open Terminal on your Mac and run:

```bash
npm install -g @vscode/vsce
```

This installs the VS Code Extension Manager globally.

---

### 5. Prepare the Extension

Navigate to your extension directory and prepare it:

```bash
# Navigate to the extension directory
cd /workspace

# Install dependencies (you're on macOS now)
npm install

# Compile TypeScript
npm run compile

# Run linter (optional but recommended)
npm run lint
```

---

### 6. Test Package Creation

Before publishing, test that packaging works:

```bash
npm run package
```

This will create a `.vsix` file (e.g., `explorer-tools-macos-1.0.0.vsix`).

If successful, you should see:
```
DONE  Packaged: /workspace/explorer-tools-macos-1.0.0.vsix
```

You can test install this locally:
```bash
code --install-extension explorer-tools-macos-1.0.0.vsix
```

---

### 7. Login to Publisher Account

Use the PAT you created in step 3:

```bash
vsce login YOUR-PUBLISHER-ID
```

When prompted, paste your Personal Access Token.

You should see:
```
Successfully logged in as YOUR-PUBLISHER-ID
```

---

### 8. Publish to Marketplace

Now publish the extension:

```bash
vsce publish
```

Or, if you want to publish with a specific version:

```bash
vsce publish 1.0.0
```

The tool will:
1. Package your extension
2. Validate the package
3. Upload to the marketplace
4. Process and publish

You should see output like:
```
Publishing explorer-tools-macos@1.0.0...
Successfully published YOUR-PUBLISHER-ID.explorer-tools-macos@1.0.0
```

---

### 9. Verify Publication

1. Go to https://marketplace.visualstudio.com/manage
2. Check that your extension appears in the list
3. Click on it to see the details
4. Wait 5-10 minutes for it to be indexed
5. Search for "Explorer Tools for macOS" in VS Code marketplace

---

## Quick Command Reference

```bash
# Install vsce
npm install -g @vscode/vsce

# Login
vsce login YOUR-PUBLISHER-ID

# Package (test)
npm run package

# Publish
vsce publish

# Publish specific version
vsce publish 1.0.0

# Unpublish (if needed - use with caution!)
vsce unpublish YOUR-PUBLISHER-ID.explorer-tools-macos
```

---

## Troubleshooting

### "Error: Missing publisher name"
- Make sure you updated `package.json` with your actual publisher ID

### "Error: Failed to login"
- Verify your Personal Access Token has correct permissions
- Make sure you selected "Marketplace: Manage" scope
- Try creating a new token

### "Error: EBADPLATFORM"
- You're not on macOS
- The extension has `"os": ["darwin"]` restriction
- You must build and publish from a Mac

### "Extension validation failed"
- Check that all required fields in `package.json` are filled
- Ensure `icon.png` exists in the `media/` folder
- Run `npm run lint` to check for code issues

### "Cannot find icon"
- Verify `media/icon.png` exists
- Icon should be at least 128x128 pixels
- PNG format is required

---

## After Publishing

### Share Your Extension

Once published, share your extension:

```
https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER-ID.explorer-tools-macos
```

### Update Repository URLs

Don't forget to update the repository URLs in `package.json` if you push to GitHub:

```json
"repository": {
  "type": "git",
  "url": "https://github.com/YOUR-USERNAME/explorer-tools-macos"
},
"bugs": {
  "url": "https://github.com/YOUR-USERNAME/explorer-tools-macos/issues"
},
"homepage": "https://github.com/YOUR-USERNAME/explorer-tools-macos#readme"
```

### Monitor Downloads and Ratings

- Check your extension's page regularly
- Respond to user issues on the marketplace
- Monitor the Issues tab in your repository

---

## Future Updates

When you want to publish an update:

1. Make your changes
2. Update version in `package.json`:
   ```json
   "version": "1.1.0"
   ```
3. Update `CHANGELOG.md` with changes
4. Compile and test:
   ```bash
   npm run compile
   npm run lint
   ```
5. Publish:
   ```bash
   vsce publish
   ```

Version numbers follow [Semantic Versioning](https://semver.org/):
- **1.0.0** → **1.0.1**: Bug fixes (patch)
- **1.0.0** → **1.1.0**: New features (minor)
- **1.0.0** → **2.0.0**: Breaking changes (major)

---

## Support Resources

- **VS Code Extension API**: https://code.visualstudio.com/api
- **Publishing Extensions**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **Marketplace Management**: https://marketplace.visualstudio.com/manage
- **vsce Documentation**: https://github.com/microsoft/vscode-vsce

---

## Important Notes

1. **macOS Requirement**: You MUST be on macOS to install dependencies and publish this extension due to the `"os": ["darwin"]` restriction.

2. **Icon Required**: Make sure `media/icon.png` exists and is at least 128x128 pixels.

3. **Publisher Name**: Don't forget to update the publisher name in `package.json` before publishing!

4. **Testing**: Always test your extension locally before publishing:
   - Press F5 in VS Code to open Extension Development Host
   - Test all features
   - Check for console errors

5. **First Publication**: The first time you publish, it may take 10-15 minutes to appear in the marketplace search.

---

## Questions?

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section above
2. Review VS Code's official publishing guide
3. Check the vsce GitHub issues: https://github.com/microsoft/vscode-vsce/issues
4. Review the extension's documentation in README.md

---

**Good luck with your publication! 🚀**
