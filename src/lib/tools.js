import glob from 'fast-glob'

async function importTool(filename) {
  let { tool } = await import(`../app/herramientas/${filename}`)
  const [category, slug] = filename.split('/')
  return {
    slug,
    category,
    ...tool,
  }
}

export async function getAllTools() {
  let filenames = await glob('*/**/page.mdx', {
    cwd: './src/app/herramientas',
  })

  let tools = await Promise.all(filenames.map(importTool))

  return tools.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
