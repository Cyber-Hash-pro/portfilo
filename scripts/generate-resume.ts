/** Publish the supplied final resume without rewriting its content. */
import fs from 'node:fs'
import path from 'node:path'
import { resume } from '../content/profile/profile'

const source = path.join(process.cwd(), 'src/Resume/Nilesh Patil.pdf')
const destination = path.join(process.cwd(), 'public', resume.file)
if (!fs.existsSync(source)) throw new Error(`Missing supplied resume: ${source}`)
fs.mkdirSync(path.dirname(destination), { recursive: true })
fs.copyFileSync(source, destination)
console.log('Published the supplied resume PDF')
