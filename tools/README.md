# Publishing JJ’s Card Corner updates

The Windows ZIP contains the app source, launcher and runtime. Use the extracted contents of the latest Windows ZIP as the starting point. Keep the offline requirements in [AGENTS.md](../AGENTS.md) intact.

1. Update the code, version.json, Settings version label and Quick start.txt. Use a version such as `1.1.0-beta.5` or `1.1.0`. Never reuse a published version.
2. Package the folder as `JJs-Card-Corner-Windows-x64.zip` and extract it into a clean location. Test that copy using a separate, temporary local data directory.
3. From this repository on the original publisher’s Windows account, run `node tools/sign-release.cjs "path/to/JJs Card Corner" JJs-Card-Corner.jju` against the extracted ZIP. The signer checks the published public key and signs the app code, interface and version with Ed25519. Keep the signed package under 16 MiB and the uncompressed JSON under 32 MiB.
4. Test the signed file in the previous update-capable release with temporary profiles. Verify restart, reopening the app, rejected corrupt files and preserving data. Check both offline and automatic delivery.
5. Publish the ZIP and the signed file together on the original GitHub repository. Use the exact tag `v` followed by the version. Mark the release Latest. The updater ignores GitHub drafts and prereleases, so put a beta label in the version and title. Verify both downloads and update the site.

The launcher, runtime, public key and file list are fixed for this package format. If the release needs a change to these, publish only the full ZIP with clear upgrade instructions. The app will direct users to a manual upgrade.

## Signing identity

The existing private key lives under `%LOCALAPPDATA%\JJsCardCornerPublisher` and is protected using Windows DPAPI for the original publisher. Preserve that Windows account and its protected data. A copy of the encrypted file alone may be unusable on a different PC. Never include that folder in an app package or repository. Only publisher.pem belongs in the ZIP. To restore a missing public key on the publisher PC, use `node tools/sign-release.cjs "path/to/JJs Card Corner" --public`. Do not initialize another identity for this series. Losing the key requires distributing a full replacement ZIP for users to install manually.
