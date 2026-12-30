# LED Video Wall Engineering Formulas & 2026 Hardware Benchmarks

Zero-dependency JavaScript engineering formulas (`src/formulas.mjs`) and tabular hardware specifications (`data/cabinet-benchmarks-2026.csv`) for commercial, sanctuary, virtual production (XR), and 138"–220" architectural direct-view LED (dvLED) video walls.

Built and maintained by **[VixWall Engineering](https://vixwall.com)** for AV integrators, electrical contractors, house-of-worship technical directors, virtual production stages, custom home builders, and home theater designers.

---

## Live Interactive Engineering Calculators & Ungated PDF Packs (Free, No Login)

| Engineering Task | Free Web Calculator / Resource | Primary Outputs |
|---|---|---|
| **Full System BOM, 5-Year TCO & Turnkey Budget** | [VixWall LED Video Wall Calculator](https://vixwall.com/calculator) | Exact cabinet grid, pixel matrix, weight, amps, common-cathode 5-yr electricity savings, EXW/FOB planning price |
| **1-Phase / 3-Phase Amperage & NEC 125% Breaker Sizing** | [LED Wall Power & Amp Calculator](https://vixwall.com/tools/led-wall-power-amp-calculator) | 120V / 208V 3-Ph / 240V / 400V 3-Ph current draw, NEC 210.20(A) breaker sizing, 20A circuit count, BTU/hr heat load |
| **NovaStar Ethernet Ports & Controller Sizing** | [NovaStar Port & Processor Calculator](https://vixwall.com/tools/novastar-port-calculator) | RJ45 port count at 8-bit/10-bit & 60Hz/120Hz, hot-backup port doubling, VX400 / VX600 / VX1000 / VX16s / VX2000 Pro / MX40 Pro match |
| **Physical Cabinet Matrix & Aspect-Ratio Snapping** | [LED Panel Count & Matrix Calculator](https://vixwall.com/tools/led-panel-count-calculator) | Snaps ft/m target size to 600×337.5, 640×480, 500×500, 500×1000, or 960×960 mm grids + resolution, dead weight, 3% spares |
| **Virtual Production & XR Volume Stage Estimator** | [Virtual Production LED Wall Calculator](https://vixwall.com/tools/virtual-production-led-wall-calculator) | P1.56 / P1.95 / P2.6 at 3840Hz vs 7680Hz scan, camera moiré distance, 208V 3-phase load, EXW/FOB hardware budget |
| **Ungated 2-Page Engineering Submittal & Budget PDFs** | [Engineering Downloads & NovaStar Resources](https://vixwall.com/downloads) | Direct PDF downloads (no email required) for XR Volume Pack, Church 16×9 Board Budget Pack, and VX-SD P1.87 Submittal Sheet |

---

## Core Engineering Formulas

### 1. Single-Phase vs. Balanced Three-Phase Electrical Load & NEC 125% Continuous Rule

Commercial LED video walls are **continuous electrical loads** when operated for 3 hours or more. Under **NEC 210.20(A)**, overcurrent protection (breakers and feeders) must be sized to at least **125% of maximum continuous current** (equivalently loading a 20A branch breaker to no more than **16A continuous**).

- **Total Max Power ($W_{\max}$)**: `Area (m²) × Max Power Density (W/m²)`
- **Average Typical Power ($W_{\text{avg}}$)**: `Area (m²) × Avg Power Density (W/m²)` (video playback averages 30%–38% of full-white peak)
- **Single-Phase Current (120V / 230V / 240V)**: `I = W / (V × PF)`
- **Balanced Three-Phase Current per Phase (208V Y / 400V Y)**: `I = W / (V_LL × √3 × PF)`
- **HVAC Heat Dissipation (BTU/hr)**: `BTU/hr = W_avg × 3.412`

### 2. NovaStar Gigabit Ethernet (RJ45) Port Capacity & HDMI Input Bottlenecks

Standard Gigabit Ethernet LED receiving card links carry:
- **8-bit @ 60Hz**: `650,000 pixels` per RJ45 port
- **10-bit @ 60Hz**: `320,000 pixels` per RJ45 port
- **120Hz High Frame Rate**: halves pixel capacity per port (`~325,000 px` @ 8-bit 120Hz)
- **Primary + Backup Loop Redundancy**: doubles required physical RJ45 outputs (`Ports_total = Ports_primary × 2`)
- **Single-Input HDMI Bottleneck Warning**: check input port bandwidth alongside total pixel capacity — `VX600` HDMI 1.3 maxes at `1920×1200@60Hz` per port and `VX1000` HDMI 1.4 maxes at `3840×2160@30Hz`; true single-cable `4K@60Hz` requires **VX2000 Pro** (HDMI 2.0, 20 ports, 13.0M px) or **COEX MX40 Pro**.

### 3. Projector Calibrated Lumens to Screen Nits vs. Self-Emissive dvLED (`138"–220"`)

When comparing flagship 4K laser projectors against 138"–220" fine-pitch dvLED walls ([full 8-dimension guide](https://vixwall.com/guides/led-video-wall-vs-4k-projector-home-theater)):

$$\text{Screen Nits (cd/m}^2\text{)} = \frac{\text{Calibrated D65 Lumens} \times \text{Screen Gain}}{\pi \times \text{Screen Area (m}^2\text{)}}$$

- **138" 16:9 screen (`5.25 m²`, 1.0 gain)** with `1,800–2,560` calibrated lumens (`3,300–3,400` ANSI rated flagship 4K laser): **`109–155 nits`** (`35–38 dBA` fan noise @ 3 ft).
- **165" 16:9 screen (`7.51 m²`, 1.0 gain)** with `1,800–2,560` calibrated lumens: **`76–109 nits`**.
- **Fine-pitch dvLED (`VX-SD` / `X-COB`)**: **`600–800 nits`** across any diagonal (`80–120 nit` dark-room cinema preset), **`0 dB` fanless** wall, `100,000-hour` rated life.

### 4. US Wood-Stud Structural Framing & Shear Backing (`72–88 mm` Flush Mount)

For architectural flush-mounted indoor walls (`4.5–7.5 lbs/sq ft` distributed dead load, detailed in [138"–220" Home Theater & Private Venue Specs](https://vixwall.com/solutions/home-theater-led-video-wall) and [AV Integrator & Builder Partner Standards](https://vixwall.com/partners)):
- **108"–138" (`~260–380 lbs`)**: Combine **`2×6` solid horizontal wood blocking** at mounting-rail elevations + continuous **`¾"` APA/CDX structural plywood** screwed across `16" o.c.` studs (double studs at wall ends; **never MDF or particleboard**).
- **163"–220" (`~545–970 lbs`)**: **Double `2×6` solid wood blocking (`16" o.c.`)** + continuous **`¾"` structural plywood** shear face, or horizontal **Unistrut** channels lag-bolted into studs.

---

## 2026 Commercial & Architectural LED Video Wall Planning Price Benchmarks

Full itemized BOMs (cabinets, processors, rigging, flight cases, EXW/FOB vs door-to-door DDP) are maintained in:
- [2026 LED Video Wall Cost Per m² & Per Sq Ft Guide](https://vixwall.com/guides/led-video-wall-cost)
- [Church 16×9 Sanctuary LED Video Wall Packages ($14.5k–$34.6k EXW/FOB)](https://vixwall.com/solutions/church-led-video-wall)
- [Virtual Production & 7680Hz XR Stage Volume Cost Guide](https://vixwall.com/solutions/virtual-production-led-wall)
- [138"–220" Home Theater & Architectural LED Wall DDP vs US Turnkey Guide](https://vixwall.com/solutions/home-theater-led-video-wall)

| Cabinet Platform | Typical Pitch | Cabinet Size | Planning Range (USD) |
|---|---|---|---|
| **Indoor Commercial SMD** (`VX-SC`) | P1.86 – P3.076 | 640×480 mm | `$580 – $1,280 / m²` (`$54 – $119 / sq ft` EXW/FOB) |
| **Outdoor Common-Cathode DOOH** (`VX-ES`) | P2.5 – P10.0 | 960×960 mm | `$720 – $1,650 / m²` (`$67 – $153 / sq ft` EXW/FOB) |
| **Touring & Stage Rental IP65** (`VX-R`) | P2.6 – P4.81 | 500×500 / 500×1000 mm | `$780 – $1,950 / m²` (`$72 – $181 / sq ft` EXW/FOB) |
| **Fine-Pitch 16:9 Architectural / COB** (`VX-SD` / `X`) | P0.93 – P1.87 | 600×337.5 / 640×480 mm | `$1,350 – $6,500 / m²` (`138"` DDP `$9.8k–$16.8k`; `220"` DDP `$18.5k–$32.8k`) |
| **Virtual Production 7680Hz XR** (`VX-R XR`) | P1.56 – P2.6 | 500×500 mm | `$1,950 – $4,800 / m²` (`$181 – $446 / sq ft` EXW/FOB) |

---

## Quick Usage (Node.js / Browser ESM)

```js
import {
  snapCabinetMatrix,
  calculateLedPowerAmps,
  calculateNovastarPorts,
  calculateProjectorScreenNits,
  calculateWallStructuralLoad,
} from "./src/formulas.mjs";

const wall = snapCabinetMatrix({
  targetWidthMm: 4877,   // ~16 ft
  targetHeightMm: 2743,  // ~9 ft
  cabinetWidthMm: 600,
  cabinetHeightMm: 337.5,
  pixelPitchMm: 1.875,
});

const power = calculateLedPowerAmps({ areaSqm: wall.areaSqm, voltage: 208, phase: 3 });
const controller = calculateNovastarPorts({ widthPx: wall.widthPx, heightPx: wall.heightPx });
const projector138 = calculateProjectorScreenNits({ calibratedLumens: 2200, diagonalInches: 138 });
const framing = calculateWallStructuralLoad({ totalCabinetWeightKg: 145, areaSqm: 5.07 });

console.log({ wall, power, controller, projector138, framing });
```

Run tests locally (Node.js 18+, zero external dependencies):

```bash
npm test
```

## Engineering Guides, Partner Trade Program & 24h Review Desk

- [LED Video Wall Cost Per Square Meter & Turnkey BOM Guide (2026)](https://vixwall.com/guides/led-video-wall-cost)
- [138"–220" LED Video Wall vs 4K Laser Projector Optical & Cost Comparison](https://vixwall.com/guides/led-video-wall-vs-4k-projector-home-theater)
- [Pixel Pitch & Viewing Distance Engineering Chart](https://vixwall.com/guides/pixel-pitch-viewing-distance-chart)
- [Common Cathode vs. Common Anode 5-Year Thermal & kWh Benchmark](https://vixwall.com/guides/common-cathode-vs-common-anode)
- [LED Screen Shipping, HS Codes, Tariffs & FOB vs. DDP Guide](https://vixwall.com/guides/led-screen-shipping-incoterms-guide)
- [AV Integrator, Designer & Builder Trade / OEM Partner Program](https://vixwall.com/partners)
- [Free 24-Hour Engineering & Local Quote Review Desk](https://vixwall.com/contact)

## License

MIT © [VixWall](https://vixwall.com)
