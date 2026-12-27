// Turns the originals in photos-original/ into resized WebP files in public/photos/.
// Metadata (including GPS location) is not copied into the output.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { join, parse } from 'node:path'

const SOURCE = 'photos-original'
const OUTPUT = 'public/photos'
const WIDTHS = [640, 1280, 1920]

const files = (await readdir(SOURCE)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
const manifest = {}

await rm(OUTPUT, { recursive: true, force: true })
await mkdir(OUTPUT, { recursive: true })

if (files.length) {
  const { default: sharp } = await import('sharp')
  for (const file of files) {
    const { name } = parse(file)
    const upright = await sharp(join(SOURCE, file)).rotate().toBuffer({ resolveWithObject: true })
    const { width, height } = upright.info
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))]
    for (const w of widths) {
      await sharp(upright.data)
        .resize({ width: w })
        .webp({ quality: 80 })
        .toFile(join(OUTPUT, `${name}-${w}.webp`))
    }
    // JPEG copy for link previews, which do not all accept WebP.
    await sharp(upright.data)
      .resize({ width: Math.min(1200, width) })
      .jpeg({ quality: 82 })
      .toFile(join(OUTPUT, `${name}-share.jpg`))
    manifest[name] = { width, height, widths }
  }
}

await writeFile('src/data/photos.generated.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`Photos processed: ${files.length}`)
