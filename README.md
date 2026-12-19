# JJ’s Card Corner

A Windows desktop ledger for sports card sellers. Track inventory, record eBay sales and expenses in USD, and see what you keep after fees, postage and card costs.

**[Download JJ’s Card Corner 1.1 Beta 3 for Windows x64](https://github.com/oAukie/Cardfolio/releases/download/v1.1.0-beta.3/JJs-Card-Corner-Windows-x64.zip)** · [Visit the website](https://oaukie.github.io/Cardfolio/) · [Try the interactive demo](https://oaukie.github.io/Cardfolio/demo/)

**Upgrading from Cardfolio?** Your existing data stays in the same folder. Switch between local seller profiles with separate inventory, sales and backups. Your existing records stay in **My ledger**. Anyone using the same Windows login can switch profiles.

Import US English eBay Orders CSV files from Seller Hub, review each sale and keep inventory manual. Live eBay sign-in and background syncing are disabled. Back up your ledger before upgrading.

![JJ’s Card Corner overview with fictional transactions](docs/assets/overview.png)

## Getting started

1. Download **JJs-Card-Corner-Windows-x64.zip** from the [latest release](https://github.com/oAukie/Cardfolio/releases/latest).
2. Right-click the ZIP and choose **Extract All**.
3. Open the extracted JJs Card Corner folder and double-click **Open JJ's Card Corner.cmd**. Keep the runtime folder beside the launcher.

The desktop app includes Node.js 26.14.0 for Windows x64. It opens in Edge or your default browser, works offline, and stores your records in `%LOCALAPPDATA%\Cardfolio`. Use **Data & backups** for a portable copy. The ledger is unencrypted and supports up to 64 MB including thumbnails.

## What's here

This repository hosts the download page and browser demo in `docs/`. The browser demo uses fictional data and resets on reload. The desktop app is distributed through GitHub Releases. The GitHub source archives contain the website only.

JJ’s Card Corner is independent of eBay. You can always enter sales manually. Please leave personal records and order details out of public [issue reports](https://github.com/oAukie/Cardfolio/issues).
