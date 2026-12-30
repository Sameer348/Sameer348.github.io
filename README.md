# Portfolio

`index.html` and `img/` are the site. Every push to `main` that touches them is copied to the
`hostinger` branch by a GitHub Action, and Hostinger then updates https://sameertahir.online.

- **Add a game:** `python3 tools/add_game.py --help`, then commit and push `main`.
- **A game went live on the App Store:** add `as:'<App Store id>'` to its row in `games`.
- **A game went live on Google Play:** add `gp:'<package name>'`; it replaces the APK button.
- **APK downloads** sit in `apk/` on the `hostinger` branch only. Put the file there, then set `ap:'<file name>'`.
- Never edit `index.html` or `img/` on the `hostinger` branch: the next sync overwrites them.

## Apps

Apps live on their own page, `#/apps`, never among the games. Add one with `python3 tools/add_game.py --app ...`; the options are explained at the top of that file.
