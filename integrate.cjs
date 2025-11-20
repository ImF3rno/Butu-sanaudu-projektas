const fs = require('fs')
const path = require('path')
const CLIENT_DIR = 'client'

function log(msg){ console.log('[integrate]', msg) }

const root = process.cwd()

function patchPackageJson() {
  const pkgPath = path.join(root, 'package.json')
  if (!fs.existsSync(pkgPath)) { log('No package.json in root. Skipping.'); return }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  pkg.scripts = pkg.scripts || {}
  const post = 'npm --prefix ./' + CLIENT_DIR + ' install && npm --prefix ./' + CLIENT_DIR + ' run build'
  if (!pkg.scripts.postinstall) pkg.scripts.postinstall = post
  else if (!pkg.scripts.postinstall.includes(CLIENT_DIR)) pkg.scripts.postinstall += ' && ' + post
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2))
  log('package.json updated with postinstall for ' + CLIENT_DIR)
}

function tryInject(filePath) {
  const code = fs.readFileSync(filePath, 'utf8')
  if (code.includes('mountFrontend(app')) { log('Already integrated in ' + filePath); return }
  let newCode = code
  if (!code.includes("server-integration-snippets/serve-frontend")) {
    newCode = "const { mountFrontend } = require('./server-integration-snippets/serve-frontend')\n" + newCode
  }
  const listenIdx = newCode.lastIndexOf('app.listen')
  const injectLine = "\n// Mount React UI at /api/users, /api/roles, /api/apartments\nmountFrontend(app, __dirname, '" + CLIENT_DIR + "')\n"
  if (listenIdx !== -1) {
    newCode = newCode.slice(0, listenIdx) + injectLine + newCode.slice(listenIdx)
  } else {
    newCode = newCode + injectLine
  }
  fs.writeFileSync(filePath, newCode, 'utf8')
  log('Injected mountFrontend into ' + filePath)
}

function injectIntoServer() {
  const candidates = ['app.js','server.js','src/app.js','src/server.js','index.js']
  for (const f of candidates) {
    const p = path.join(root, f)
    if (fs.existsSync(p)) { tryInject(p); return }
  }
  log('No typical server entry found. Please inject manually.')
}

patchPackageJson()
injectIntoServer()
log('Done. Now run: npm start (after building client).')
