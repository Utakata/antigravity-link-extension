注意：現在、バージョン 1.16.4 または 1.15.8 がこの最新バージョンで動作するはずです。ダウンロードはこちらから： https://antigravity.google/releases
Google は絶えず破壊的な変更を加えており、最新のターゲット向けの開発は現時点では困難な状況です。

# Antigravity Link (VS Code 拡張機能)

[English](README.md) | 日本語

[![Open VSX Version](https://img.shields.io/open-vsx/v/cafetechne/antigravity-link-extension)](https://open-vsx.org/extension/cafetechne/antigravity-link-extension)
[![Open VSX Downloads](https://img.shields.io/open-vsx/dt/cafetechne/antigravity-link-extension)](https://open-vsx.org/extension/cafetechne/antigravity-link-extension)
[![GitHub Stars](https://img.shields.io/github/stars/cafeTechne/antigravity-link-extension)](https://github.com/cafeTechne/antigravity-link-extension/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

GitHub リポジトリ: https://github.com/cafeTechne/antigravity-link-extension

Open VSX: https://open-vsx.org/extension/cafetechne/antigravity-link-extension

Antigravity のセッションをスマートフォンに繋ぎます。モバイル向けインターフェースからファイルをアップロードしたり、音声をテキスト入力したり、複数のアクティブな Antigravity チャットを操作したりできます。

## 対象ユーザー

- Google の Antigravity IDE 用に、シンプルでセキュアなモバイル向けアプリを求めているチーム。
- 外出先でも素早くファイルをアップロードし、音声入力機能を利用したいパワーユーザー。
- 実行中の Antigravity セッションとゼロコンフィグで連携したい新規開発者。

## 主な機能

- アクティブな Antigravity チャットへのファイルアップロード。
- モバイルからの音声入力（マイクの権限を取得するため HTTPS が必須）。
- 複数の Antigravity ウィンドウに対応したアクティブインスタンスの切り替え。
- トークン認証を備えたローカル専用サーバー。

## デモ画像

| | | |
| --- | --- | --- |
| ![Demo 1](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391120745-IMG_0857.png) | ![Demo 2](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391144709-IMG_0856.png) | ![Demo 3](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391155346-IMG_0855.png) |
| ![Demo 4](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391162186-IMG_0854.png) | ![Demo 5](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391172827-IMG_0853.png) | ![Demo 6](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391181215-IMG_0852.png) |
| ![Demo 7](https://raw.githubusercontent.com/cafeTechne/antigravity-link-extension/main/demo_photos/1769391189291-IMG_0851.png) | | |

## クイックスタート

1) Antigravity をリモートデバッグモードで起動します。これは**必須**です。このフラグなしで起動したセッションは、拡張機能から認識されません。

例（Windows のスタートメニューのショートカットのパス）:
```powershell
& "C:\Users\<ユーザー名>\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Antigravity\Antigravity.lnk" --remote-debugging-port=9000
```
`<ユーザー名>` はご自身の Windows ユーザー名に置き換えてください。複数の Antigravity セッションを起動できますが、すべてのウィンドウをこのコマンドで起動する必要があります。

2) VS Code で以下を実行します：
`Antigravity Link: サーバーを起動 (Start Server)`

3) 続けて以下を実行します：
`Antigravity Link: QRコードを表示 (Show QR Code)`

4) スマートフォンで QR コードをスキャンします。モバイル UI の準備が整います。

5) スマートフォンから「証明書が自己署名であるため接続が安全ではない」と警告される場合があります。これはローカル HTTPS 接続の仕様です。ブラウザの「詳細設定」等からそのまま進んでください（文言は Safari/Chrome/Firefox によって異なります）。

## コマンド一覧

| コマンド | 説明 |
| --- | --- |
| Antigravity Link: Start Server | ローカルブリッジサーバーを起動します。 |
| Antigravity Link: Stop Server | サーバーを停止します。 |
| Antigravity Link: Show QR Code | 接続用の QR コードを表示します。 |
| Antigravity Link: Select Network Interface | 接続に使用するネットワークインターフェースを手動で選択します。 |

## 設定

| 設定 | デフォルト | 説明 |
| --- | --- | --- |
| `antigravityLink.port` | `3000` | ローカルブリッジサーバーのポート。 |
| `antigravityLink.autoStart` | `false` | VS Code 起動時にサーバーを自動起動する。 |
| `antigravityLink.useHttps` | `true` | マイクを使用するため HTTPS 経由で提供する。 |
| `antigravityLink.preferredNetworkInterface` | `""` | IPアドレスの解決に優先して使用するネットワーク。 |

## スタンドアロンとワークスペースアセットの違い

この拡張機能は自己完結型です。独自の `public/` アセットと `uploads/` フォルダを同梱しており、親ディレクトリでの `npm run dev` ビルドを必要としません。

もし*ワークスペース*内に `public/` または `uploads/` が存在する場合、拡張機能は自動的にそのパスを優先します。これにより、モバイル UI をカスタマイズしたり、プロジェクトのルートにアップロードファイルを保存したりするのが容易になりますが、ワークスペースによって挙動が異なる場合があります。

## 仕組み（概要）

- 拡張機能がローカルサーバー（HTTP または HTTPS）を起動します。
- Chrome DevTools Protocol (CDP) を通じて Antigravity のターゲットを検出します。
- スマートフォンがモバイル UI に接続し、アップロードやコマンドリクエストを送信します。
- 拡張機能は、選択されたチャットターゲットにデータを注入し、ファイルを `uploads/` に保存します。

## セキュリティとプライバシー

- サーバーはローカルで動作し、トークンによって認証されます。
- モバイルでマイクにアクセスできるようにするため、デフォルトで HTTPS が有効になっています。
- この拡張機能によってデータがサードパーティのサービスに送信されることはありません。

## トラブルシューティング

- **インスタンスが見つからない**: すべての Antigravity ウィンドウが前述の `--remote-debugging-port` コマンドで起動されていることを確認してください。
- **モバイルから接続できない**: スマートフォンと PC が同じネットワークに接続されていることを確認してください。Hyper-V 等の影響で異なる IP が使われる場合は「Select Network Interface」コマンドを使用して正しいネットワークを選択してください。
- **アップロードは完了したがチャットに反映されない**: モバイル UI 上で正しいアクティブインスタンスが選択されているか確認してください。

## FAQ

1) **Antigravity をデバッグポート付きで起動しないと動作しませんか？**
はい、クイックスタートで示されている正確な起動コマンドを使用してください。`--remote-debugging-port` なしで起動された Antigravity ウィンドウは検出・制御できません。

2) **複数のセッションを同時に実行できますか？**
はい。前述のコマンドで各ウィンドウを起動している限り、複数の Antigravity ウィンドウがサポートされます。

## コントリビューション

Pull Request を受け付けており、貢献者を積極的に探しています。ご協力いただける場合は、コードベースの TODO を確認するか、アイデアについて話し合うための Issue を作成してください。
環境構築および PR に関する注意点は `CONTRIBUTING.md` を参照してください。

## ライセンス

MIT ライセンス。`LICENSE` を参照してください。
