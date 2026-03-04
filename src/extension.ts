import { localize } from './utils/i18n';
import * as vscode from 'vscode';
import * as os from 'os';
import { AntigravityServer } from './server/index';
import qrcode from 'qrcode';

let server: AntigravityServer | null = null;
let outputChannel: vscode.OutputChannel;
let statusBarItem: vscode.StatusBarItem;

// Global Context
let globalContext: vscode.ExtensionContext;

export async function activate(context: vscode.ExtensionContext) {
    globalContext = context;
    outputChannel = vscode.window.createOutputChannel("Antigravity Link");
    outputChannel.appendLine(localize('activating'));

    // Status Bar Item
    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    statusBarItem.command = "antigravity-link.showQR";
    context.subscriptions.push(statusBarItem);

    // Register Commands
    context.subscriptions.push(
        vscode.commands.registerCommand('antigravity-link.start', async () => {
            await startServer(context);
        }),
        vscode.commands.registerCommand('antigravity-link.stop', async () => {
            await stopServer();
        }),
        vscode.commands.registerCommand('antigravity-link.showQR', async () => {
            await showQR();
        }),
        vscode.commands.registerCommand('antigravity-link.selectNetworkInterface', async () => {
            await selectNetworkInterface();
        })
    );

    // Check Auto-Start (Legacy feature)
    const config = vscode.workspace.getConfiguration('antigravityLink');
    if (config.get('autoStart', false)) {
        await startServer(context);
    } else {
        updateStatusBar(false);
    }
}

async function startServer(context: vscode.ExtensionContext) {
    if (server) {
        vscode.window.showInformationMessage(localize('alreadyRunning'));
        return;
    }

    const config = vscode.workspace.getConfiguration('antigravityLink');
    const port = config.get<number>('port', 3000);
    const useHttps = config.get<boolean>('useHttps', true);
    const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;

    // Start the server
    const newServer = new AntigravityServer(port, context.extensionPath, workspaceRoot, useHttps);

    try {
        const urls = await newServer.start();
        server = newServer; // Only assign global server AFTER it has successfully started and has URLs

        console.log(`[Extension] Server started: ${urls.localUrl}`);
        console.log(`[Extension] Secure URL: ${urls.secureUrl}`);

        outputChannel.appendLine(localize('serverStarted'));
        outputChannel.appendLine(localize('local') + urls.localUrl);
        outputChannel.appendLine(localize('secure') + urls.secureUrl);

        // Store URLs for QR generation
        context.workspaceState.update('ag_urls', urls);

        updateStatusBar(true, port);

        // Auto-open QR code
        await showQR();
    } catch (e) {
        server = null;
        outputChannel.appendLine(`${localize('failedStart')} ${e}`);
        vscode.window.showErrorMessage(`${localize('failedStartPopup')} ${e}`);
        updateStatusBar(false);
    }
}

async function stopServer() {
    if (!server) {
        vscode.window.showInformationMessage(localize('notRunningInfo'));
        return;
    }

    try {
        server.stop();
        server = null;
        outputChannel.appendLine(localize('serverStopped'));
        vscode.window.showInformationMessage(localize('serverStoppedPopup'));
        updateStatusBar(false);
    } catch (e) {
        vscode.window.showErrorMessage(`${localize('failedStop')} ${e}`);
    }
}

async function showQR() {
    if (!server) {
        const startServerAction = localize('startServerAction');
        const selection = await vscode.window.showWarningMessage(localize('notRunningWarning'), startServerAction);
        if (selection === startServerAction) {
            await startServer(globalContext);
        }
        return;
    }

    try {
        const secureUrl = server.secureUrl;
        const localUrl = server.localUrl;
        const token = (server as any).token || '';

        console.log(`[Extension] showQR: secureUrl="${secureUrl}", localUrl="${localUrl}"`);
        outputChannel.appendLine(`[Extension] ${localize('generatingQR')} ${secureUrl || localUrl}`);

        const displayUrl = secureUrl || localUrl;
        if (!displayUrl || displayUrl === 'https://:' || displayUrl === 'http://:') {
            vscode.window.showErrorMessage(localize('noValidUrl'));
            return;
        }

        // Generate QR Data URL
        const qrDataUrl = await qrcode.toDataURL(displayUrl);

        // Create Webview Panel
        const panel = vscode.window.createWebviewPanel(
            'antigravityLinkQR',
            'Antigravity Link QR',
            vscode.ViewColumn.One,
            {}
        );

        panel.webview.html = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: #1a1a1a; color: white; font-family: sans-serif; }
                    h1 { font-size: 1.5rem; margin-bottom: 20px; }
                    img { background: white; padding: 10px; border-radius: 8px; }
                    p { margin-top: 20px; opacity: 0.8; }
                    .url { font-family: monospace; background: #333; padding: 4px 8px; border-radius: 4px; }
                </style>
            </head>
            <body>
                <h1>${localize('scanToConnect')}</h1>
                <img src="${qrDataUrl}" width="300" height="300" />
                <p>${localize('scanInstructions')}</p>
                <p>URL: <span class="url">${displayUrl}</span></p>
                <p>Token: <span class="url">${token}</span></p>
            </body>
            </html>
        `;

    } catch (e) {
        vscode.window.showErrorMessage(`${localize('failedGenerateQR')} ${e}`);
    }
}

function updateStatusBar(running: boolean, port?: number) {
    if (running) {
        statusBarItem.text = `$(broadcast) Link: ${port}`;
        statusBarItem.tooltip = localize('linkRunning');
        statusBarItem.show();
    } else {
        statusBarItem.text = `$(broadcast) Link: Off`;
        statusBarItem.tooltip = localize('linkStopped');
        statusBarItem.command = "antigravity-link.start";
        statusBarItem.show();
    }
}

export function deactivate() {
    if (server) {
        server.stop();
    }
}

async function selectNetworkInterface() {
    const interfaces = os.networkInterfaces();
    const items: vscode.QuickPickItem[] = [];

    items.push({
        label: localize('networkAuto'),
        description: "",
        detail: "Let the extension choose the best IP automatically"
    });

    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name] || []) {
            if (!iface.internal && iface.family === 'IPv4') {
                items.push({
                    label: name,
                    description: iface.address,
                    detail: "IPv4"
                });
            }
        }
    }

    if (items.length === 1) {
        vscode.window.showInformationMessage(localize('noNetworkFound'));
        return;
    }

    const selected = await vscode.window.showQuickPick(items, {
        placeHolder: localize('selectNetworkPrompt')
    });

    if (selected) {
        const config = vscode.workspace.getConfiguration('antigravityLink');
        const valueToSave = selected.label === localize('networkAuto') ? "" : selected.label;
        await config.update('preferredNetworkInterface', valueToSave, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(localize('networkSaved') + selected.label);
    }
}
