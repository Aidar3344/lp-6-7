// Central place for every Tweakful image, so pages and data import by name.
const files = import.meta.glob('../assets/tweakful/*.{png,jpg}', { eager: true, import: 'default' })

const img = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.(png|jpg)$/, ''), url]),
)

export default img
