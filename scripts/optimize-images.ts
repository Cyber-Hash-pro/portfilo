/**
 * Converts source artwork into the sizes the site serves.
 * Put originals in `artwork-src/<folder>/<name>.png` (or .svg), then run `pnpm images`.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const source = path.join(process.cwd(), 'artwork-src')
const target = path.join(process.cwd(), 'public/images')

if (!fs.existsSync(source)) {
  console.error('No artwork-src folder found. See "Images" in the README.')
  process.exit(1)
}

for (const folder of fs.readdirSync(source)) {
  const files = fs.readdirSync(path.join(source, folder)).filter((file) => /\.(png|jpe?g|webp|svg)$/i.test(file))
  fs.mkdirSync(path.join(target, folder), { recursive: true })
  for (const file of files) {
    const input = path.join(source, folder, file)
    const output = path.join(target, folder, path.parse(file).name)
    for (const [suffix, width] of [['', 1536], ['-1024', 1024], ['-640', 640]] as const) {
      const image = sharp(input).resize({ width, withoutEnlargement: true })
      await image.clone().webp({ quality: 80, effort: 6 }).toFile(`${output}${suffix}.webp`)
      await image.clone().avif({ quality: 60, effort: 6 }).toFile(`${output}${suffix}.avif`)
    }
    console.log(`${folder}/${file}`)
  }
}
