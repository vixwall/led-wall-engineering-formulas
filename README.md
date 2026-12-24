# LED Video Wall Engineering Formulas & 2026 Hardware Benchmarks

Zero-dependency JavaScript engineering formulas (`src/formulas.mjs`) and tabular hardware specifications (`data/cabinet-benchmarks-2026.csv`) for commercial direct-view LED (dvLED) video walls.

Built and maintained by **[VixWall Engineering](https://vixwall.com)** for AV integrators, electrical contractors, house-of-worship technical directors, touring production crews, and virtual production stages.

---

## Live Interactive Engineering Calculators (Free, No Login Required)

| Engineering Task | Free Web Calculator | Primary Outputs |
|---|---|---|
| **Full System BOM, 5-Year TCO & Turnkey Budget** | [VixWall LED Video Wall Calculator](https://vixwall.com/calculator) | Exact cabinet grid, pixel matrix, weight, amps, common-cathode 5-yr electricity savings, EXW/FOB planning price |
| **1-Phase / 3-Phase Amperage & NEC 125% Breaker Sizing** | [LED Wall Power & Amp Calculator](https://vixwall.com/tools/led-wall-power-amp-calculator) | 120V / 208V 3-Ph / 240V / 400V 3-Ph current draw, NEC 210.20(A) breaker sizing, 20A circuit count, BTU/hr heat load |
| **NovaStar Ethernet Ports & Controller Sizing** | [NovaStar Port & Processor Calculator](https://vixwall.com/tools/novastar-port-calculator) | RJ45 port count at 8-bit/10-bit & 60Hz/120Hz, hot-backup port doubling, VX400 / VX600 / VX1000 / VX16s / MX40 Pro match |
| **Physical Cabinet Matrix & Aspect-Ratio Snapping** | [LED Panel Count & Matrix Calculator](https://vixwall.com/tools/led-panel-count-calculator) | Snaps ft/m target size to 600×337.5, 640×480, 500×500, 500×1000, or 960×960 mm grids + resolution, dead weight, 3% spares |
| **Virtual Production & XR Volume Stage Estimator** | [Virtual Production LED Wall Calculator](https://vixwall.com/tools/virtual-production-led-wall-calculator) | P1.56 / P1.95 / P2.6 at 3840Hz vs 7680Hz scan, camera moiré distance, 208V 3-phase load, EXW/FOB hardware budget |

---

## Core Engineering Formulas

### 1. Single-Phase vs. Balanced Three-Phase Electrical Load & NEC 125% Continuous Rule

Commercial LED video walls are **continuous electrical loads** when operated for 3 hours or more. Under **NEC 210.20(A)**, overcurrent protection (breakers and feeders) must be sized to at least **125% of maximum continuous current** (equivalently loading a 20A branch breaker to no more than **16A continuous**).

- **Total Max Power ($W_{\max}$)**:
  $$W_{\max} = \text{Area (m}^2\text{)} \times \text{Max Power Density (W/m}^2\text{)}$$
- **Average Typical Power ($W_{\text{avg}}$)** (video content typically runs at 30%–38% of full-white peak):
  $$W_{\text{avg}} = \text{Area (m}^2\text{)} \times \text{Avg Power Density (W/m}^2\text{)}$$
- **Single-Phase Current (120V / 230V / 240V)**:
  $$I_{1\phi} = \frac{W}{V \times \text{PF}}$$
- **Balanced Three-Phase Current per Phase (208V Y / 400V Y)**:
  $$I_{3\phi} = \frac{W}{V_{LL} \times \sqrt{3} \times \text{PF}}$$
- **HVAC Heat Dissipation (BTU/hr)**:
  $$\text{BTU/hr} = W_{\text{avg}} \times 3.412$$

**Worked Example — 16 × 9 ft (4.80 × 2.70 m = 12.96 m² snapped / 13.38 m² nominal) Indoor P2.5 Wall (`PF = 0.92`, `560 W/m²` max, `190 W/m²` avg):**
- Peak load: `7,493 W` | Typical video load: `2,542 W` (`8,674 BTU/hr`)
- **120V Single-Phase**: `23.0 A` avg / `67.9 A` peak → `84.8 A` NEC 125% continuous capacity (`5 × 20A` dedicated circuits)
- **208V Three-Phase**: `7.7 A/leg` avg / `22.6 A/leg` peak → `28.3 A/leg` NEC 125% continuous capacity (fits cleanly on a single **30A 3-pole 208V** feeder)

### 2. NovaStar Gigabit Ethernet (RJ45) Port Capacity

Standard Gigabit Ethernet LED receiving card links carry:
- **8-bit @ 60Hz**: `650,000 pixels` per RJ45 port
- **10-bit @ 60Hz**: `320,000 pixels` per RJ45 port (COEX / HDR pipelines vary by receiving card)
- **120Hz High Frame Rate**: halves pixel capacity per port (`~325,000 px` @ 8-bit 120Hz)
- **Primary + Backup Loop Redundancy**: doubles required physical RJ45 outputs (`Ports_total = Ports_primary × 2`)

| Resolution | Total Pixels | 8-bit @ 60Hz Ports | With Hot-Backup | Minimum Single NovaStar All-in-One |
|---|---:|---:|---:|---|
| `1920 × 1080` (FHD) | 2,073,600 | 4 ports | 8 ports | **VX400** (4 ports, 2.6M px) / **VX1000** w/ backup |
| `2560 × 1440` (QHD) | 3,686,400 | 6 ports | 12 ports | **VX600** (6 ports, 3.9M px) / **VX16s** w/ backup |
| `3840 × 1080` (32:9 Ribbon) | 4,147,200 | 7 ports | 14 ports | **VX1000** (10 ports, 6.5M px) |
| `3840 × 2160` (True 4K UHD) | 8,294,400 | 13 ports | 26 ports | **VX16s** (16 ports, 10.4M px) or **MX40 Pro** (20 ports) |

### 3. Viewing Distance & Camera Moiré Rules

- **Minimum readable distance**: $\text{Pitch (mm)} \times 1.0\text{ m}$ ($\approx 3.3\text{ ft per mm}$)
- **Recommended comfortable viewing distance**: $\text{Pitch (mm)} \times 2.5\text{ m}$ ($\approx 8.2\text{ ft per mm}$)
- **Visual acuity / seamless threshold**: $\text{Pitch (mm)} \times 3.4\text{ m}$ ($\approx 11.2\text{ ft per mm}$)
- **In-camera VFX / XR minimum subject-to-wall buffer**: typically $\text{Pitch (mm)} \times 2.2\text{ m}$ at `f/2.8–f/4` with `7680 Hz` refresh rate and genlock to prevent moiré and rolling-shutter scanlines.

---

## 2026 Commercial LED Video Wall Planning Price Benchmarks (EXW / FOB Factory-Direct)

Full BOM breakdown (cabinets, processors, rigging, flight cases, DDP sea/air freight) is maintained in the [2026 LED Video Wall Cost Guide](https://vixwall.com/guides/led-video-wall-cost) and [Church LED Video Wall Pricing Guide](https://vixwall.com/solutions/church-led-video-wall).

| Cabinet Platform | Typical Pitch | Cabinet Size | EXW / FOB USD per m² | EXW / FOB USD per sq ft |
|---|---|---|---|---|
| **Indoor Commercial SMD** (`VX-FB`) | P1.86 – P3.076 | 640×480 mm | `$580 – $1,280 / m²` | `$54 – $119 / sq ft` |
| **Outdoor Common-Cathode DOOH** (`VX-ES`) | P4.0 – P10.0 | 960×960 mm | `$720 – $1,650 / m²` | `$67 – $153 / sq ft` |
| **Touring & Stage Rental IP65** (`VX-R`) | P2.6 – P4.81 | 500×500 / 500×1000 mm | `$780 – $1,950 / m²` | `$72 – $181 / sq ft` |
| **Fine-Pitch 16:9 COB / Flip-Chip** (`VX-SD`) | P0.93 – P1.87 | 600×337.5 mm | `$1,350 – $6,500 / m²` | `$125 – $604 / sq ft` |
| **Virtual Production 7680Hz XR** (`VX-VP`) | P1.56 – P2.6 | 500×500 mm | `$1,950 – $4,800 / m²` | `$181 – $446 / sq ft` |

---

## Quick Usage (Node.js / Browser ESM)

```js
import {
  snapCabinetMatrix,
  calculateLedPowerAmps,
  calculateNovastarPorts,
} from "./src/formulas.mjs";

const wall = snapCabinetMatrix({
  targetWidthMm: 4877,   // ~16 ft
  targetHeightMm: 2743,  // ~9 ft
  cabinetWidthMm: 600,
  cabinetHeightMm: 337.5,
  pixelPitchMm: 2.5,
});

const power = calculateLedPowerAmps({
  areaSqm: wall.areaSqm,
  voltage: 208,
  phase: 3,
});

const controller = calculateNovastarPorts({
  widthPx: wall.widthPx,
  heightPx: wall.heightPx,
  bitDepth: 8,
  frameRateHz: 60,
});

console.log({ wall, power, controller });
```

Run tests locally (Node.js 18+, zero external dependencies):

```bash
npm test
```

## Engineering Guides & Spec Downloads

- [LED Video Wall Cost Per Square Meter & Turnkey BOM Guide (2026)](https://vixwall.com/guides/led-video-wall-cost)
- [Pixel Pitch & Viewing Distance Engineering Chart](https://vixwall.com/guides/pixel-pitch-viewing-distance-chart)
- [Common Cathode vs. Common Anode 5-Year Thermal & kWh Benchmark](https://vixwall.com/guides/common-cathode-vs-common-anode)
- [LED Screen Shipping, HS Codes, Tariffs & FOB vs. DDP Guide](https://vixwall.com/guides/led-screen-shipping-incoterms-guide)
- [CAD Blocks & Spec Sheet Downloads](https://vixwall.com/downloads)

## License

MIT © [VixWall](https://vixwall.com)
