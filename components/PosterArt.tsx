// Each entry positions a standalone vector in the local SVG coordinate system.
type Placement = [
  name: string,
  x: number,
  y: number,
  width: number,
  height: number,
]
function Shapes({ items }: { items: Placement[] }) {
  return items.map(([name, x, y, width, height]) => (
    <image
      key={name}
      className={name}
      href={`/assets/layers/${name}.svg`}
      x={x}
      y={y}
      width={width}
      height={height}
      preserveAspectRatio="none"
    />
  ))
}

export function PosterArt() {
  return (
    <div className="art" aria-hidden="true">
      <svg className="composition" viewBox="0 0 800 680">
        <Shapes
          items={[
            ["blue-crown", 0, -60, 330, 260],
            ["blue-spine", 175, 105, 374, 367],
            ["blue-base", 0, 472, 550, 160],
            ["blue-tab", 549, 350, 251, 122],
            ["upper-guide", 0, -64, 635, 272],
            ["lower-guide", 92, 403, 558, 277],
            ["axis", 630, 0, 20, 680],
            ["curve", 320, 80, 310, 630],
            ["blue-grid", 80, -40, 720, 660],
            ["black-cross", 504, 310, 296, 318],
            ["cross-grid", 504, 310, 296, 318],
            ["white-spark", 608, 454, 92, 92],
            ["black-spark", 270, 110, 100, 88],
            ["lower-crosshair", 199, 405, 90, 110],
            ["serial", 702, 33, 44, 41],
            ["gray-scale", 671, 86, 75, 13],
            ["dots", 714, 111, 32, 23],
            ["asterisk", 715, 144, 31, 31],
            ["annotation", 684, 279, 60, 22],
            ["bottom-scale", 42, 621, 300, 24],
          ]}
        />
      </svg>
      <svg className="compact" viewBox="0 0 400 600" preserveAspectRatio="none">
        <Shapes
          items={[
            ["blue-crown", 105, -12, 176, 136],
            ["blue-spine", 201, 75, 199, 350],
            ["blue-base", 105, 425, 295, 129],
            ["upper-guide", 45, -12, 340, 136],
            ["curve", 238, 285, 195, 346],
            ["axis", 340, 0, 20, 600],
            ["blue-grid", 181, -10, 245, 566],
            ["black-spark", 221, 40, 82, 70],
            ["black-cross", 294, 439, 128, 157],
            ["white-spark", 348, 498, 44, 44],
            ["serial", 355, 20, 28, 26],
          ]}
        />
      </svg>
      <svg className="stamp" viewBox="0 0 419 182">
        <Shapes
          items={[
            ["stamp-base", 0, 0, 292, 182],
            ["stamp-shadow", 253, 73, 166, 84],
            ["stamp-arrow", 64, 5, 164, 164],
            ["stamp-outline", 176, -19, 202, 131],
          ]}
        />
      </svg>
      <svg className="circuit" viewBox="40 540 244 142">
        <Shapes
          items={[
            ["wire", 48, 548, 193, 51],
            ["rings", 42, 542, 205, 63],
            ["nodes", 76, 542, 123, 62],
            ["target", 41, 619, 24, 22],
            ["dial", 71, 617, 141, 26],
            ["inverse-target", 224, 620, 23, 23],
            ["progress", 43, 660, 156, 11],
            ["barcode", 205, 659, 75, 20],
          ]}
        />
      </svg>
      <b />
      <span>Portfolio © 2026</span>
    </div>
  )
}
