import { readFileSync, writeFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { App } from './App'

const path = 'dist/index.html'
const template = readFileSync(path, 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Missing React root in built HTML')

const markup = renderToString(<App />)
writeFileSync(path, template.replace(root, () => `<div id="root">${markup}</div>`))
