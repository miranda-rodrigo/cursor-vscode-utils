/**
 * Cursor macOS Utilities Extension
 * 
 * This extension adds macOS-specific context menu actions to the Explorer view:
 * 1. Open in Finder (with path copy)
 * 2. Open Dedicated Terminal (with path copy) - VS Code integrated terminal
 * 3. Open Terminal.app (with path copy) - macOS native terminal
 */

import * as vscode from 'vscode';
import * as cp from 'child_process';
import * as path from 'path';

// Logging prefix for consistency
const LOG_PREFIX = '[Cursor Utils]';

/**
 * Check if running on macOS
 */
function isMacOS(): boolean {
    return process.platform === 'darwin';
}

/**
 * Copy text to clipboard
 * @param text - Text to copy to clipboard
 */
async function copyToClipboard(text: string): Promise<void> {
    await vscode.env.clipboard.writeText(text);
    console.log(`${LOG_PREFIX} Copied to clipboard: ${text}`);
}

/**
 * Open Finder and reveal the target path
 * @param targetPath - Path to reveal in Finder
 */
function revealInFinder(targetPath: string): void {
    const command = `open -R ${JSON.stringify(targetPath)}`;
    cp.exec(command, (error) => {
        if (error) {
            console.error(`${LOG_PREFIX} Error opening Finder:`, error);
        } else {
            console.log(`${LOG_PREFIX} Opened in Finder: ${targetPath}`);
        }
    });
}

/**
 * Open VS Code integrated terminal at the specified directory
 * @param cwd - Working directory for the terminal
 */
function openVsCodeIntegratedTerminal(cwd: string): void {
    const baseName = path.basename(cwd);
    const terminal = vscode.window.createTerminal({ 
        name: `Dedicated: ${baseName}`, 
        cwd 
    });
    terminal.show();
    console.log(`${LOG_PREFIX} Created integrated terminal at: ${cwd}`);
}

/**
 * Open macOS native Terminal.app at the specified directory
 * @param cwd - Working directory for Terminal.app
 */
function openMacNativeTerminal(cwd: string): void {
    // Launch Terminal.app and cd into the directory
    // Using AppleScript for reliable behavior
    const escapedCwd = escapeForShell(cwd);
    const script = `osascript -e 'tell application "Terminal" to activate' -e 'tell application "Terminal" to do script "cd ${escapedCwd}"'`;
    cp.exec(script, (error) => {
        if (error) {
            console.error(`${LOG_PREFIX} Error opening Terminal.app:`, error);
        } else {
            console.log(`${LOG_PREFIX} Opened Terminal.app at: ${cwd}`);
        }
    });
}

/**
 * Escape path for shell command
 * @param p - Path to escape
 * @returns Escaped path string
 */
function escapeForShell(p: string): string {
    return p.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

/**
 * Get filesystem path from VS Code URI context
 * @param uri - Optional URI from command context
 * @returns Filesystem path string or undefined
 */
function getFsPathFromContext(uri?: vscode.Uri): string | undefined {
    // First try the provided URI
    if (uri && uri.scheme === 'file') {
        return uri.fsPath;
    }
    
    // Fallback to active text editor
    const active = vscode.window.activeTextEditor?.document.uri;
    if (active && active.scheme === 'file') {
        return active.fsPath;
    }
    
    return undefined;
}

/**
 * Get directory path for file or folder
 * @param targetPath - File or folder path
 * @returns Directory path
 */
function getDirectoryPath(targetPath: string): string {
    // If it has an extension, it's likely a file - return parent directory
    return path.extname(targetPath) ? path.dirname(targetPath) : targetPath;
}

/**
 * Extension activation function
 * @param context - VS Code extension context
 */
export function activate(context: vscode.ExtensionContext): void {
    console.log(`${LOG_PREFIX} Activating extension...`);
    
    // Check if running on macOS
    if (!isMacOS()) {
        console.warn(`${LOG_PREFIX} Extension is macOS-only, but running on: ${process.platform}`);
        vscode.window.showWarningMessage('Cursor macOS Utilities is only available on macOS.');
        return;
    }

    console.log(`${LOG_PREFIX} macOS detected, registering commands...`);

    // Command: Open in Finder (copy path)
    const openInFinderCmd = vscode.commands.registerCommand('cursorUtils.openInFinder', async (uri?: vscode.Uri) => {
        console.log(`${LOG_PREFIX} Executing openInFinder command`);
        
        const targetPath = getFsPathFromContext(uri);
        if (!targetPath) {
            vscode.window.showInformationMessage('No file or folder selected.');
            return;
        }
        
        // Copy path to clipboard first
        await copyToClipboard(targetPath);
        
        // Then reveal in Finder
        revealInFinder(targetPath);
        
        vscode.window.showInformationMessage(`Opened in Finder and copied path: ${path.basename(targetPath)}`);
    });

    // Command: Open Dedicated Terminal (copy path)
    const openDedicatedTerminalCmd = vscode.commands.registerCommand('cursorUtils.openDedicatedTerminal', async (uri?: vscode.Uri) => {
        console.log(`${LOG_PREFIX} Executing openDedicatedTerminal command`);
        
        const targetPath = getFsPathFromContext(uri);
        if (!targetPath) {
            vscode.window.showInformationMessage('No file or folder selected.');
            return;
        }
        
        // Copy path to clipboard first
        await copyToClipboard(targetPath);

        // Get directory path and open integrated terminal
        const cwd = getDirectoryPath(targetPath);
        openVsCodeIntegratedTerminal(cwd);
        
        vscode.window.showInformationMessage(`Opened terminal and copied path: ${path.basename(targetPath)}`);
    });

    // Command: Open Terminal.app (copy path)
    const openNativeTerminalCmd = vscode.commands.registerCommand('cursorUtils.openNativeTerminal', async (uri?: vscode.Uri) => {
        console.log(`${LOG_PREFIX} Executing openNativeTerminal command`);
        
        const targetPath = getFsPathFromContext(uri);
        if (!targetPath) {
            vscode.window.showInformationMessage('No file or folder selected.');
            return;
        }
        
        // Copy path to clipboard first
        await copyToClipboard(targetPath);
        
        // Get directory path and open native Terminal.app
        const cwd = getDirectoryPath(targetPath);
        openMacNativeTerminal(cwd);
        
        vscode.window.showInformationMessage(`Opened Terminal.app and copied path: ${path.basename(targetPath)}`);
    });

    // Register all commands with the extension context
    context.subscriptions.push(
        openInFinderCmd,
        openDedicatedTerminalCmd,
        openNativeTerminalCmd
  );
  
  console.log(`${LOG_PREFIX} All commands registered successfully`);
}

/**
 * Extension deactivation function
 */
export function deactivate(): void {
  console.log(`${LOG_PREFIX} Extension deactivated`);
}

