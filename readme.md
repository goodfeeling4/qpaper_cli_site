# qpaper-cli — Agent & Developer Documentation

`qpaper-cli` is a single-binary Rust CLI that converts structured JSON question papers (`input.json`) and Markdown-based solution files (`solution.json` or `.md`) into print-ready, two-column PDFs using `printpdf`—with zero browser or HTML/CSS dependencies.

---

## Browser PDF Editor

The page includes a JSON editor that runs the same qpaper-cli Rust renderer in the
browser using WebAssembly. Edit the JSON directly and select **Run qpaper-cli** to
create the question paper and (when `solution.json` is populated) solution key,
then preview or download either PDF. The included `sample.png` is loaded for the
starter paper. Reference other diagrams by a site-relative path in `image`, or
embed PNG/JPEG bytes as a base64 data URL directly in that JSON field.

The WASM module is generated from the Rust source in the parent directory:

```sh
cargo install wasm-bindgen-cli --version 0.2.130 --locked
./build-wasm.sh
```

The script writes `pdfhtml/wasm/qpaper_cli.js` and its `.wasm` companion. Deploy
the `wasm/` directory with the static site and serve the site over HTTP.

---

## 1. Agent Workflow

Any AI agent can generate exam papers and answer keys in 3 steps:

1. **Generate `input.json`** with page geometry, headers, sections, and questions (`mcq`, `short`, `long`).
2. **Generate `output.pdf`**:
   - Linux: `./qpaper-cli input.json output.pdf`
   - Windows: `.\qpaper-cliwin.exe input.json output.pdf`
3. **(Optional) Generate `solution.pdf`**:
   - Scaffold template: `./qpaper-cli --init-solution input.json solution.json` (or `.md`)
   - Populate MCQ `answer` and subjective `markdown` fields.
   - Render: `./qpaper-cli input.json solution.pdf -s solution.json`

---

## 2. CLI Commands

| Action | Linux | Windows |
| --- | --- | --- |
| Make binary executable | `chmod +x qpaper-cli` | *(not required)* |
| Generate Question Paper | `./qpaper-cli input.json output.pdf` | `.\qpaper-cliwin.exe input.json output.pdf` |
| Scaffold Blank Solution (`.json` or `.md`) | `./qpaper-cli --init-solution input.json solution.json` | `.\qpaper-cliwin.exe --init-solution input.json solution.json` |
| Generate Solution Key PDF | `./qpaper-cli input.json solution.pdf -s solution.json` | `.\qpaper-cliwin.exe input.json solution.pdf -s solution.json` |

- Default input path (if omitted): `input.json`
- Default output path (if omitted): `output.pdf` (or `solution.pdf` when `-s` / `--solution` is passed)

---

## 3. Supported Fonts & Typography

`qpaper-cli` uses PDF's **5 built-in Type1 fonts** (`WinAnsiEncoding`), so no external `.ttf`/`.otf` font files are required:

| Font Kind | Built-in PDF Font | Used For |
| --- | --- | --- |
| Regular | `Helvetica` | Body text, question text, options, table cells |
| Bold | `HelveticaBold` | Section titles, bold headers, `**bold**`, `Q1.` labels |
| Italic | `HelveticaOblique` | Section instructions, `*italic*` |
| Bold Italic | `HelveticaBoldOblique` | `***bold italic***` |
| Monospace | `Courier` | `` `inline code` `` and fenced ```` ``` ```` code blocks |

- **WinAnsi-Safe Symbol Normalization:** Non-WinAnsi Unicode characters (e.g. `→`, `⇌`, `≤`, `≥`, `≠`, `≈`, Greek symbols, Unicode sub/superscripts) are automatically normalized so missing-glyph `?` characters do not appear.
- **Vector Checkmarks:** Correct MCQ options in `solution.pdf` are marked with a crisp green vector path (`Op::DrawLine`) rather than a font glyph.

---

## 4. Question Paper JSON Structure (`input.json`)

```json
{
  "title": "Monthly Test - Science (Class VIII)",
  "page": {
    "width_mm": 210,
    "height_mm": 297,
    "margin_mm": 12,
    "column_gap_mm": 8,
    "column_rule": true
  },
  "style": {
    "font_size": 9.5,
    "section_size": 10.5,
    "line_height": 13.0,
    "question_gap_mm": 3.0,
    "section_gap_mm": 4.0,
    "image_max_height_mm": 32.0
  },
  "headers": [
    { "text": "GREENWOOD PUBLIC SCHOOL", "font_size": 15, "bold": true, "align": "center", "gap_mm": 1.5 },
    { "text": "Subject: Science | Class: VIII", "font_size": 9.5, "align": "left", "gap_mm": 0.0 },
    { "text": "Time: 1 Hour | Max Marks: 30", "font_size": 9.5, "bold": true, "align": "right", "same_line": true, "gap_mm": 2.0 }
  ],
  "header_rule": { "show": true, "thickness_pt": 0.8, "gap_mm": 4.0 },
  "sections": [
    {
      "title": "Section A: Multiple Choice Questions",
      "instructions": "Choose the correct option. Each question carries 1 mark.",
      "questions": [
        {
          "type": "mcq",
          "text": "Which planet is known as the Red Planet?",
          "options": ["Venus", "Mars", "Jupiter", "Saturn"]
        },
        {
          "type": "short",
          "text": "Observe the diagram and identify the process.",
          "image": "sample.png",
          "image_height_mm": 24
        }
      ]
    }
  ]
}
```

### Field Reference (`input.json`)

| Object | Field | Type | Default | Description |
| --- | --- | --- | --- | --- |
| Root | `title` | `string` | `"Question Paper"` | PDF document title |
| `page` | `width_mm` | `float` | `210.0` | Page width in millimeters (A4 = 210) |
| `page` | `height_mm` | `float` | `297.0` | Page height in millimeters (A4 = 297) |
| `page` | `margin_mm` | `float` | `14.0` | Outer page margin in mm |
| `page` | `column_gap_mm` | `float` | `8.0` | Gap between the two columns in mm |
| `page` | `column_rule` | `bool` | `true` | Draw vertical divider line between columns |
| `style` | `font_size` | `float` | `9.5` | Base question/body font size in pt |
| `style` | `section_size` | `float` | `11.0` | Section heading font size in pt |
| `style` | `line_height` | `float` | `13.0` | Line height in pt |
| `style` | `question_gap_mm` | `float` | `3.0` | Vertical spacing after each question |
| `style` | `section_gap_mm` | `float` | `4.0` | Vertical spacing between sections |
| `style` | `image_max_height_mm` | `float` | `35.0` | Default max height for embedded images |
| `headers[]` | `text` | `string` | `""` | Header line text |
| `headers[]` | `font_size` | `float` | `12.0` | Font size in pt |
| `headers[]` | `bold` | `bool` | `false` | Use `HelveticaBold` |
| `headers[]` | `align` | `string` | `"center"` | `"left"`, `"center"`, or `"right"` |
| `headers[]` | `x_mm`, `y_mm` | `float?` | `null` | Optional absolute coordinates in mm |
| `headers[]` | `same_line` | `bool` | `false` | Render on the same baseline as previous header |
| `headers[]` | `gap_mm` | `float` | `2.0` | Vertical gap after this header line |
| `headers[]` | `color` | `[f32; 3]` | `[0, 0, 0]` | RGB color values (`0.0` to `1.0`) |
| `header_rule` | `show` | `bool` | `true` | Draw horizontal rule below headers |
| `header_rule` | `thickness_pt` | `float` | `0.8` | Rule thickness in pt |
| `header_rule` | `gap_mm` | `float` | `4.0` | Space below rule before columns start |
| `sections[]` | `title` | `string` | `""` | Section heading |
| `sections[]` | `instructions` | `string?` | `null` | Optional italic instruction line |
| `questions[]` | `type` | `string` | `""` | `"mcq"`, `"short"`, or `"long"` |
| `questions[]` | `text` | `string` | `""` | Question prompt |
| `questions[]` | `options` | `string[]` | `[]` | Option list for `"mcq"` (auto 2-col or 1-col) |
| `questions[]` | `image` | `string?` | `null` | Relative path to PNG or JPEG diagram |
| `questions[]` | `image_height_mm` | `float?` | `null` | Override image height in mm (aspect-ratio preserved) |

---

## 5. Solution Key Structure (`solution.json`)

Solutions are keyed by question number (`"Q1"`, `"q1"`, or `"1"`):

```json
{
  "title": "Solutions: Monthly Test - Science (Class VIII)",
  "solutions": {
    "Q1": { "answer": "b" },
    "Q2": { "answer": "(a)" },
    "Q6": {
      "markdown": "**Friction** opposes relative motion.\n\n- **Lubrication:** Reduces surface contact.\n- **Ball bearings:** Converts sliding to *rolling friction*."
    },
    "Q8": {
      "markdown": "| Feature | Renewable | Non-Renewable |\n| --- | --- | --- |\n| **Example** | Solar | Coal |"
    }
  }
}
```

- **MCQ `answer` formats accepted:** `"b"`, `"(b)"`, `"B"`, `"2"` (1-based index), exact option text, or comma-separated values (`"a, c"`) for multiple correct options.
- **Shorthand:** Plain string values (`"Q1": "b"`, `"Q6": "**Friction**..."`) are also supported.

---

## 6. Supported Markdown & Math in Solutions

- **Headings:** `#` through `####`
- **Inline styles:** `**bold**`, `*italic*`, `***bold italic***`, `` `inline code` ``
- **Code blocks:** Fenced ```` ``` ```` blocks rendered in `Courier` with a shaded background
- **Lists:** Bullet lists (`-`, `*`, `+`) and numbered lists (`1.`, `2.`) with nested indentation
- **Blockquotes:** `>` rendered with a green accent bar
- **Tables:** Bordered Markdown tables (`| Col 1 | Col 2 |`) with shaded headers and wrapped cells
- **Horizontal rules:** `---`
- **Subscripts & Superscripts:** `H_2O`, `NO_3^-`, `x^2`, `10^{-3}`
- **LaTeX Math:** Inline `$...$` and display `$$...$$` with common LaTeX commands (`\theta`, `\Delta`, `\pi`, `\times`, `\div`, `\pm`, `\leq`, `\geq`, `\neq`, `\approx`, `\rightarrow`, `\rightleftharpoons`, `\frac{a}{b}`, `\text{...}`, etc.)

---

## 7. Included Sample Files

The following sample files are included in this directory as a working reference:

- [`input.json`](./input.json) — Complete Class VIII Science question paper definition (MCQs, Short Answer, Long Answer, headers, and page styling).
- [`solution.json`](./solution.json) — Matching solution key with MCQ answers, Markdown explanations, tables, blockquotes, and LaTeX math.
- [`output.pdf`](./output.pdf) — Question paper PDF generated from `input.json`.
- [`solution.pdf`](./solution.pdf) — Solution key PDF generated from `input.json` + `solution.json`.

