// Validate the artifacts imported by WeChat Developer Tools, without cloud access.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const project = JSON.parse(fs.readFileSync(path.join(root, 'project.config.json'), 'utf8'))
assert.equal(project.miniprogramRoot, 'dist/', 'Developer Tools must import the Taro dist output')
assert.equal(project.cloudfunctionRoot, 'cloudfunctions/')
const output = path.join(root, project.miniprogramRoot)
const app = JSON.parse(fs.readFileSync(path.join(output, 'app.json'), 'utf8'))
assert.ok(app.pages.length > 0, 'The application must have pages')
for (const page of app.pages) {
  // Taro can hoist page styles into shared chunks, so page-local wxss is optional.
  for (const extension of ['js', 'json', 'wxml']) {
    assert.ok(fs.existsSync(path.join(output, `${page}.${extension}`)), `Missing page artifact: ${page}.${extension}`)
  }
}
for (const item of app.tabBar.list) {
  assert.ok(app.pages.includes(item.pagePath), `Unregistered tab: ${item.pagePath}`)
  for (const key of ['iconPath', 'selectedIconPath']) {
    assert.ok(fs.existsSync(path.join(output, item[key])), `Missing tab icon: ${item[key]}`)
  }
}
console.log(`Verified ${app.pages.length} pages and ${app.tabBar.list.length * 2} tab icons in dist/`)
