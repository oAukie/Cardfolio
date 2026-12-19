# JJ’s Card Corner

A Windows desktop ledger for sports card sellers. Track inventory, record eBay sales and expenses in USD, and see what you keep after fees, postage and card costs.

**[Download JJ’s Card Corner 1.1 Beta 4 for Windows x64](https://github.com/oAukie/Cardfolio/releases/download/v1.1.0-beta.4/JJs-Card-Corner-Windows-x64.zip)** · [Visit the website](https://oaukie.github.io/Cardfolio/) · [Try the interactive demo](https://oaukie.github.io/Cardfolio/demo/)

**Upgrading from Cardfolio?** Your existing data stays in the same folder. Switch between local seller profiles with separate inventory, sales and backups. Your existing records stay in **My ledger**. Anyone using the same Windows login can switch profiles.

Import US English eBay Orders CSV files from Seller Hub, review each sale and keep inventory manual. Live eBay sign-in and background syncing are disabled. Back up your ledger before upgrading.

![JJ’s Card Corner overview with fictional transactions](docs/assets/overview.png)

## Getting started

1. Download **JJs-Card-Corner-Windows-x64.zip** from the [latest release](https://github.com/oAukie/Cardfolio/releases/latest).
2. Right-click the ZIP and choose **Extract All**.
3. Open the extracted JJs Card Corner folder and double-click **Open JJ's Card Corner.cmd**. Keep the runtime folder beside the launcher.

The desktop app includes Node.js 26.14.0 for Windows x64. It opens in Edge or your default browser, works offline, and stores your records in `%LOCALAPPDATA%\Cardfolio`. Use **Settings** for a portable copy. The ledger is unencrypted and supports up to 64 MB including thumbnails.

## Offline use and optional updates

Every desktop workflow works offline. The app needs no account, activation or online version check. The first time you upgrade from Beta 3 or earlier, use the full ZIP. Keep the extracted folder and continue opening the same launcher.

By default the desktop app checks GitHub when due, about once a day while running. It downloads and verifies signed updates in the background. Choose **Restart now** when ready or **Later** to keep working. To disable checks or check manually, open **Settings → App updates**. No ledger or profile data is sent to GitHub.

For a PC that should never check GitHub, place an empty file named **offline.txt** next to the launcher before opening it. To install a future update without a connection, copy the [signed update file](https://github.com/oAukie/Cardfolio/releases/latest/download/JJs-Card-Corner.jju) from a newer release to that PC and select **Settings → App updates → Install offline**. The update file requires Beta 4 or later and must be newer than the installed version. Runtime or launcher changes require the full ZIP.

## What's here

This repository hosts the download page and browser demo in `docs/`. The browser demo uses fictional data and resets on reload. The desktop app is distributed through GitHub Releases. The GitHub source archives contain the website and [release tools](tools/README.md).

JJ’s Card Corner is independent of eBay. You can always enter sales manually. Please leave personal records and order details out of public [issue reports](https://github.com/oAukie/Cardfolio/issues).
