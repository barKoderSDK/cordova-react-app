# The React app of the Cordova sample

The user interface of the Cordova sample, built with [Vite](https://vite.dev) and React. See the README one folder up
for the whole app.

- `npm start`: the app in a browser at http://localhost:3000 (the scanner itself needs Cordova on a device)
- `npm run build`: the production build in `build/`, which goes into Cordova's `www/` folder
- `npm run copy-to-cordova`: copies the barkoder-cordova plugin's JavaScript from Cordova's `plugins/` folder into
  `src/react_plugins/` (it also runs before every build)
