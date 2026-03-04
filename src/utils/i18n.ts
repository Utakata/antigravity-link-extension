import * as vscode from 'vscode';

interface Translations {
    [key: string]: {
        [key: string]: string;
    };
}

const translations: Translations = {
    en: {
        activating: "🚀 Antigravity Link: Activating...",
        alreadyRunning: "Antigravity Link server is already running.",
        serverStarted: "✅ Server running!",
        local: "   Local:  ",
        secure: "   Secure: ",
        failedStart: "❌ Failed to start server:",
        failedStartPopup: "Antigravity Link failed to start:",
        notRunningInfo: "Antigravity Link server is not running.",
        serverStopped: "🛑 Server stopped.",
        serverStoppedPopup: "Antigravity Link server stopped.",
        failedStop: "Failed to stop server:",
        notRunningWarning: "Server is not running.",
        startServerAction: "Start Server",
        generatingQR: "Generating QR for:",
        noValidUrl: "No valid server URL available for QR generation. Please wait or restart the server.",
        scanToConnect: "📱 Scan to Connect",
        scanInstructions: "Connect your mobile device to control Antigravity.",
        failedGenerateQR: "Failed to generate QR:",
        linkRunning: "Antigravity Link Server Running - Click to Show QR",
        linkStopped: "Antigravity Link Server Stopped - Click to Start",
        selectNetwork: "Select Network Interface",
        selectNetworkPrompt: "Select the network interface for the mobile connection",
        networkSaved: "Network interface preference saved: ",
        noNetworkFound: "No valid network interfaces found.",
        networkAuto: "Auto-detect (Recommended)",
        mobileDebugUploadProbe: "CDP not connected",
        mobileDebugSnapshot: "CDP not connected",
    },
    ja: {
        activating: "🚀 Antigravity Link: 起動中...",
        alreadyRunning: "Antigravity Link サーバーはすでに実行中です。",
        serverStarted: "✅ サーバーが起動しました！",
        local: "   ローカル: ",
        secure: "   セキュア: ",
        failedStart: "❌ サーバーの起動に失敗しました:",
        failedStartPopup: "Antigravity Link の起動に失敗しました:",
        notRunningInfo: "Antigravity Link サーバーは実行されていません。",
        serverStopped: "🛑 サーバーを停止しました。",
        serverStoppedPopup: "Antigravity Link サーバーを停止しました。",
        failedStop: "サーバーの停止に失敗しました:",
        notRunningWarning: "サーバーが実行されていません。",
        startServerAction: "サーバーを起動",
        generatingQR: "QRコードを生成中:",
        noValidUrl: "QRコードを生成するための有効なサーバーURLがありません。しばらく待つか、サーバーを再起動してください。",
        scanToConnect: "📱 スキャンして接続",
        scanInstructions: "モバイルデバイスを接続して Antigravity を操作します。",
        failedGenerateQR: "QRコードの生成に失敗しました:",
        linkRunning: "Antigravity Link サーバー実行中 - クリックでQRを表示",
        linkStopped: "Antigravity Link サーバー停止中 - クリックで起動",
        selectNetwork: "ネットワークインターフェースを選択",
        selectNetworkPrompt: "モバイル接続用のネットワークインターフェースを選択してください",
        networkSaved: "ネットワークインターフェースの設定を保存しました: ",
        noNetworkFound: "有効なネットワークインターフェースが見つかりませんでした。",
        networkAuto: "自動検出 (推奨)",
        mobileDebugUploadProbe: "CDPに接続されていません",
        mobileDebugSnapshot: "CDPに接続されていません",
    }
};

export function localize(key: string): string {
    const lang = vscode.env.language.startsWith('ja') ? 'ja' : 'en';
    const bundle = translations[lang] || translations['en'];
    return bundle[key] || translations['en'][key] || key;
}
