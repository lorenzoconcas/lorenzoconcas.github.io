// Schermate dei lavori scelti in home: basta mettere in src/assets/screens/ file come travelbuddy-1.png, travelbuddy-2.png…
const files = import.meta.glob<string>('../assets/screens/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
const byName = Object.entries(files)
  .map(([path, url]) => ({ name: path.split('/').pop()!.split('.')[0], url }))

export const screen = (name: string) => byName.find((s) => s.name === name)?.url
