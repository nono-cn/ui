import { execFileSync, spawnSync } from 'node:child_process'
import path from 'node:path'

const gitDir = execFileSync('git', ['rev-parse', '--git-common-dir'], { encoding: 'utf8' }).trim()
const checkout = path.dirname(path.resolve(gitDir))
const folder = path.relative(checkout, process.cwd()).split(path.sep).join('/')

if (folder.startsWith('..') || path.isAbsolute(folder)) {
  console.error(`The test container only sees ${checkout}: this worktree is outside it.`)
  process.exit(1)
}

function compose(...args: string[]) {
  const project = ['--file', 'compose.yaml', '--project-directory', checkout]
  const { status } = spawnSync('docker', ['compose', ...project, ...args], { stdio: 'inherit' })
  if (status !== 0) process.exit(status ?? 1)
}

const terminal = process.stdin.isTTY && process.stdout.isTTY ? [] : ['--no-tty']
const vitest = ['vitest', 'run', ...process.argv.slice(2)]

compose('up', '--detach', '--build', '--quiet-build')
compose('exec', ...terminal, '--workdir', `/work/${folder}`, 'test', ...vitest)
