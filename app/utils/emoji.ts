import { promises as fs } from 'node:fs'
import { join, extname, basename } from 'node:path'

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif'])

export type PackSummary = {
  name: string
  count: number
  cover: string
  zipExists: boolean
}

export function isImageFile(name: string) {
  return IMAGE_EXTS.has(extname(name).toLowerCase())
}

export function normalizePackName(input: string) {
  let decoded = input
  try {
    decoded = decodeURIComponent(input)
  } catch {
    decoded = input
  }

  const clean = basename(decoded).trim()
  if (!clean || clean === '.' || clean === '..') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid pack name' })
  }
  return clean
}

export function normalizeFileName(input: string) {
  let decoded = input
  try {
    decoded = decodeURIComponent(input)
  } catch {
    decoded = input
  }

  const clean = basename(decoded).trim()
  if (!clean || clean === '.' || clean === '..') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid file name' })
  }
  return clean
}

export async function getPackImageFiles(root: string, pack: string) {
  const dir = join(root, pack)
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isFile() && isImageFile(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN', { numeric: true }))
}

export async function listPacks(root: string): Promise<PackSummary[]> {
  const entries = await fs.readdir(root, { withFileTypes: true })
  const dirs = entries.filter((entry) => entry.isDirectory())

  const packs = await Promise.all(dirs.map(async (dir) => {
    const name = dir.name
    const files = await getPackImageFiles(root, name)
    if (files.length === 0) {
      return null
    }

    const zipPath = join(root, `${name}.zip`)
    let zipExists = false
    try {
      const st = await fs.stat(zipPath)
      zipExists = st.isFile()
    } catch {
      zipExists = false
    }

    return {
      name,
      count: files.length,
      cover: files[0],
      zipExists
    }
  }))

  return packs
    .filter((item): item is PackSummary => Boolean(item))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN', { numeric: true }))
}

export function contentTypeByExt(fileName: string) {
  const ext = extname(fileName).toLowerCase()
  if (ext === '.png') return 'image/png'
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
  if (ext === '.gif') return 'image/gif'
  if (ext === '.webp') return 'image/webp'
  if (ext === '.avif') return 'image/avif'
  return 'application/octet-stream'
}
