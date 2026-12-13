import type { JsMajorGroup } from '../../types/atlas';

export const PILLARS_4_TO_7: JsMajorGroup[] = [
  {
    id: 'pillar-4-themes',
    scope: 'public',
    name: '4. Giao diện, Theme & Màu sắc',
    description: '12 ThemeId chuẩn thống nhất toàn hệ sinh thái webdocs kèm bộ hàm kiểm định độ tương phản WCAG AA (>= 4.5).',
    groups: [
      {
        id: 'themes-presets',
        name: 'Bộ 12 Theme Chuẩn Hệ sinh thái',
        description: '7 theme sáng/in ấn và 5 theme tối/kỹ thuật ánh xạ 1-1 sang Slidekit, Remotion và MDX-Book.',
        items: [
          {
            id: 'THEME_IDS',
            groupId: 'themes-presets',
            name: 'THEME_IDS',
            title: 'THEME_IDS',
            kind: 'const',
            subpath: './themes',
            summary: 'Danh sách 12 mã ThemeId bất biến (sgk-vietnam, nordic-textbook, blueprint-cad, cinema-dark...).',
            definition: 'Dùng để duyệt hoặc kiểm định danh mục theme hợp lệ trong các studio trình diễn.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Danh sách theme chuẩn' }],
            relatedApis: [{ name: 'THEMES', targetId: 'THEMES', note: 'Từ điển đầy đủ 12 ThemeSpec' }],
            syntax: { signature: 'const THEME_IDS: readonly ThemeId[]', parameters: [] },
            defaultTab: 'swatches',
            exampleCode: `import { THEME_IDS, getTheme } from 'fastorganicchemistry/themes';
const swatches = THEME_IDS.map((id) => getTheme(id));
return { count: THEME_IDS.length, swatches };`,
          },
          {
            id: 'THEMES',
            groupId: 'themes-presets',
            name: 'THEMES',
            title: 'THEMES',
            kind: 'const',
            subpath: './themes',
            summary: 'Từ điển bất biến ánh xạ 12 ThemeId sang đối tượng ThemeSpec đầy đủ meta và slots màu.',
            definition: 'Mỗi theme đều đảm bảo contrastRatio(ink, canvas) ≥ 4.5 chuẩn WCAG AA.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Bảng màu 12 theme' }],
            relatedApis: [{ name: 'getTheme', targetId: 'getTheme', note: 'Tra cứu theme theo id' }],
            syntax: { signature: 'const THEMES: Readonly<Record<ThemeId, ThemeSpec>>', parameters: [] },
            defaultTab: 'swatches',
            exampleCode: `import { THEMES } from 'fastorganicchemistry/themes';
return { totalThemes: Object.keys(THEMES).length, swatches: Object.values(THEMES) };`,
          },
          {
            id: 'getTheme',
            groupId: 'themes-presets',
            name: 'getTheme',
            title: 'getTheme(id)',
            kind: 'function',
            subpath: './themes',
            summary: 'Lấy đặc tả ThemeSpec theo ThemeId; ném NOT_FOUND nếu id không tồn tại.',
            definition: 'Trả về bản đóng băng gồm meta (mode, printSafe, colorblindSafe) và slots màu.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Tra cứu theme' }],
            relatedApis: [{ name: 'resolveTheme', targetId: 'resolveTheme', note: 'Phân giải theme có mặc định' }],
            syntax: {
              signature: 'getTheme(id: ThemeId): ThemeSpec',
              parameters: [{ name: 'id', type: 'ThemeId', required: true, description: 'Mã theme trong 12 ThemeId chuẩn.' }],
              returnType: 'ThemeSpec',
            },
            defaultTab: 'swatches',
            exampleCode: `import { getTheme } from 'fastorganicchemistry/themes';
const theme = getTheme('blueprint-cad');
return { id: theme.id, mode: theme.meta.mode, swatches: [theme] };`,
          },
          {
            id: 'resolveTheme',
            groupId: 'themes-presets',
            name: 'resolveTheme',
            title: 'resolveTheme(themeOrId?)',
            kind: 'function',
            subpath: './themes',
            summary: 'Phân giải ThemeId hoặc ThemeSpec về ThemeSpec chuẩn, mặc định là sgk-vietnam.',
            definition: 'Giúp các hàm dựng SceneIR chấp nhận linh hoạt cả chuỗi id lẫn đối tượng theme.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Phân giải theme' }],
            relatedApis: [{ name: 'getTheme', targetId: 'getTheme', note: 'Lấy theme theo id' }],
            syntax: {
              signature: 'resolveTheme(themeOrId?: ThemeId | ThemeSpec): ThemeSpec',
              parameters: [{ name: 'themeOrId', type: 'ThemeId | ThemeSpec', required: false, description: 'Tên theme hoặc đối tượng theme.' }],
              returnType: 'ThemeSpec',
            },
            defaultTab: 'swatches',
            exampleCode: `import { resolveTheme } from 'fastorganicchemistry/themes';
const t = resolveTheme('manuscript-parchment');
return { resolvedId: t.id, printSafe: t.meta.printSafe, swatches: [t] };`,
          },
        ],
      },
      {
        id: 'themes-color-wcag',
        name: 'Kiểm định Độ tương phản WCAG 2.1',
        description: 'Tính độ sáng tương đối, tỉ số tương phản và kiểm tra chuẩn tiếp cận WCAG AA.',
        items: [
          {
            id: 'relativeLuminance',
            groupId: 'themes-color-wcag',
            name: 'relativeLuminance',
            title: 'relativeLuminance(hex)',
            kind: 'function',
            subpath: './themes',
            summary: 'Tính độ sáng tương đối sRGB (0..1) theo chuẩn WCAG 2.1 từ mã màu #RGB hoặc #RRGGBB.',
            definition: 'Hàm nền tảng tính toán độ tương phản mà không dùng thư viện màu ngoài.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Tính toán màu sắc' }],
            relatedApis: [{ name: 'contrastRatio', targetId: 'contrastRatio', note: 'Tính tỉ số tương phản' }],
            syntax: {
              signature: 'relativeLuminance(hex: string): number',
              parameters: [{ name: 'hex', type: 'string', required: true, description: 'Mã màu hex, ví dụ "#0F172A".' }],
              returnType: 'number',
            },
            defaultTab: 'metrics',
            exampleCode: `import { relativeLuminance } from 'fastorganicchemistry/themes';
return {
  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),
  slate900: Number(relativeLuminance('#0F172A').toFixed(4)),
  cobalt: Number(relativeLuminance('#1D4ED8').toFixed(4)),
};`,
          },
          {
            id: 'contrastRatio',
            groupId: 'themes-color-wcag',
            name: 'contrastRatio',
            title: 'contrastRatio(hexA, hexB)',
            kind: 'function',
            subpath: './themes',
            summary: 'Tính tỉ số tương phản WCAG (1.0 đến 21.0) giữa màu chữ và màu nền.',
            definition: 'Dùng kiểm định bắt buộc mọi theme phải đạt >= 4.5 cho văn bản thường.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Kiểm định tương phản' }],
            relatedApis: [{ name: 'isWcagAA', targetId: 'isWcagAA', note: 'Kiểm tra ngưỡng AA' }],
            syntax: {
              signature: 'contrastRatio(hexA: string, hexB: string): number',
              parameters: [
                { name: 'hexA', type: 'string', required: true, description: 'Mã màu thứ nhất.' },
                { name: 'hexB', type: 'string', required: true, description: 'Mã màu thứ hai.' },
              ],
              returnType: 'number',
            },
            defaultTab: 'table',
            exampleCode: `import { THEME_IDS, contrastRatio, getTheme } from 'fastorganicchemistry/themes';
import { createDataTable } from 'fastorganicchemistry/serialization';
const rows = THEME_IDS.map((id) => {
  const t = getTheme(id);
  const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
  return { id, mode: t.meta.mode, ink: t.slots.ink, canvas: t.slots.canvas, ratio, wcagAA: ratio >= 4.5 ? 'Đạt' : 'Không đạt' };
});
const table = createDataTable(
  'Kiểm định độ tương phản WCAG AA cho 12 ThemeId',
  [
    { key: 'id', label: 'ThemeId' },
    { key: 'mode', label: 'Chế độ' },
    { key: 'ratio', label: 'Tỉ số tương phản', align: 'right' },
    { key: 'wcagAA', label: 'Chuẩn AA (>=4.5)' },
  ],
  rows,
);
return { allPassed: rows.every((r) => r.ratio >= 4.5), table };`,
          },
          {
            id: 'isWcagAA',
            groupId: 'themes-color-wcag',
            name: 'isWcagAA',
            title: 'isWcagAA(foregroundHex, backgroundHex, largeText?)',
            kind: 'function',
            subpath: './themes',
            summary: 'Kiểm tra cặp màu chữ/nền có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn).',
            definition: 'Hàm vị từ kiểm tra nhanh chất lượng đọc rõ khi xuất slide hoặc sách giáo khoa.',
            modules: [{ name: 'fastorganicchemistry/themes', purpose: 'Vị từ WCAG AA' }],
            relatedApis: [{ name: 'contrastRatio', targetId: 'contrastRatio', note: 'Giá trị tỉ số tương phản' }],
            syntax: {
              signature: 'isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean',
              parameters: [
                { name: 'foregroundHex', type: 'string', required: true, description: 'Màu chữ.' },
                { name: 'backgroundHex', type: 'string', required: true, description: 'Màu nền.' },
                { name: 'largeText', type: 'boolean', required: false, description: 'Cờ chữ kích thước lớn.' },
              ],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { isWcagAA, getTheme } from 'fastorganicchemistry/themes';
const t = getTheme('sgk-vietnam');
return {
  inkOnCanvas: isWcagAA(t.slots.ink, t.slots.canvas),
  primaryOnCanvas: isWcagAA(t.slots.primary, t.slots.canvas),
  accentOnCanvas: isWcagAA(t.slots.accent, t.slots.canvas),
};`,
          },
        ],
      },
    ],
  },
  {
    id: 'pillar-5-graphics',
    scope: 'public',
    name: '5. Đồ họa, Bảng biểu & Tuần tự hóa',
    description: 'Kiến trúc SceneIR đa lớp (tách bước giảng dạy), trình dựng hình phân tử 2D, phổ IR/MS, cơ chế phản ứng, SvgDriver, CanvasDriver và xuất bảng CSV/Markdown.',
    groups: [
      {
        id: 'graphics-organic',
        name: 'Trực quan hóa Hữu cơ Đa lớp (Phân tử, IR, MS, Cơ chế)',
        description: 'Dựng SceneIR tách bước cho cấu trúc phân tử 2D, phổ hồng ngoại IR, phổ khối lượng MS, micelle và cơ chế phản ứng.',
        items: [
          {
            id: 'buildMoleculeScene',
            groupId: 'graphics-organic',
            name: 'buildMoleculeScene',
            title: 'buildMoleculeScene(molecule, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Dựng SceneIR 3 lớp tách bước cho công thức cấu tạo 2D & khung carbon (góc 120°/180°, vòng thơm, tô màu nhóm chức).',
            definition: 'Hỗ trợ cả chế độ đầy đủ và công thức khung carbon (skeletal: true) kèm nhãn KaTeX.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'SceneIR phân tử' }, { name: 'fastorganicchemistry/svg', purpose: 'Driver SVG' }],
            relatedApis: [{ name: 'moleculeLayer', targetId: 'moleculeLayer', note: 'Lớp nguyên tử & liên kết' }, { name: 'renderSvg', targetId: 'renderSvg', note: 'Xuất SVG' }],
            syntax: {
              signature: 'buildMoleculeScene(molecule: OrganicMoleculeEntity, options?: SceneBuilderOptions & { skeletal?: boolean }): SceneIR',
              parameters: [
                { name: 'molecule', type: 'OrganicMoleculeEntity', required: true, description: 'Thực thể phân tử hữu cơ 2D.' },
                { name: 'options', type: 'SceneBuilderOptions & { skeletal?: boolean }', required: false, description: 'Kích thước, theme và cờ skeletal.' },
              ],
              returnType: 'SceneIR',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const ester = createPresetMolecule('etAc', 'ethyl-acetate');
const scene = buildMoleculeScene(ester, { width: 580, height: 340, theme: 'sgk-vietnam' });
return { layers: scene.layers.length, latexCount: scene.latexLabels.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'moleculeLayer',
            groupId: 'graphics-organic',
            name: 'moleculeLayer',
            title: 'moleculeLayer(molecule, theme?, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo cặp lớp SceneLayer (khung carbon bước 1 + nhóm chức bước 2) để ghép tự do vào SceneBuilder.',
            definition: 'Tách riêng liên kết nền và nhóm chức nổi bật giúp trình chiếu từng bước trên Slidekit/Remotion.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Tạo lớp phân tử' }],
            relatedApis: [{ name: 'buildMoleculeScene', targetId: 'buildMoleculeScene', note: 'Dựng SceneIR đầy đủ' }],
            syntax: {
              signature: 'moleculeLayer(molecule: OrganicMoleculeEntity, theme?: ThemeId | ThemeSpec, options?: { skeletal?: boolean }): readonly SceneLayer[]',
              parameters: [
                { name: 'molecule', type: 'OrganicMoleculeEntity', required: true, description: 'Phân tử hữu cơ.' },
                { name: 'theme', type: 'ThemeId | ThemeSpec', required: false, description: 'Theme hiển thị.' },
              ],
              returnType: 'readonly SceneLayer[]',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildScene, moleculeLayer } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const phenol = createPresetMolecule('ph1', 'phenol');
const layers = moleculeLayer(phenol, 'chalkboard-atelier');
const scene = buildScene(layers, { width: 540, height: 320, theme: 'chalkboard-atelier', bounds: { x: [-3.2, 3.2], y: [-2.2, 3.6] } });
return { layerIds: layers.map((l) => l.id).join(', '), scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'buildIrSpectrumScene',
            groupId: 'graphics-organic',
            name: 'buildIrSpectrumScene',
            title: 'buildIrSpectrumScene(spectrum, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Mô phỏng đồ thị phổ hồng ngoại IR trục số sóng ngược 4000 → 400 cm⁻¹ kèm đỉnh truyền qua và nhãn nhóm chức.',
            definition: 'Dựng đường cong mượt theo phân bố Gauss cho từng đỉnh hấp thụ rộng (-OH, -COOH) hoặc nhọn (C=O).',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'SceneIR phổ IR' }],
            relatedApis: [{ name: 'analyzeIrSpectrum', targetId: 'analyzeIrSpectrum', note: 'Giải thích đỉnh IR' }],
            syntax: {
              signature: 'buildIrSpectrumScene(spectrum: IrSpectrumEntity, options?: SceneBuilderOptions): SceneIR',
              parameters: [
                { name: 'spectrum', type: 'IrSpectrumEntity', required: true, description: 'Thực thể phổ IR.' },
                { name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Kích thước và theme.' },
              ],
              returnType: 'SceneIR',
            },
            defaultTab: 'svg',
            exampleCode: `import { createIrSpectrum } from 'fastorganicchemistry';
import { buildIrSpectrumScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const ir = createIrSpectrum('irAcetic', 'Acetic acid (CH3COOH)', [
  { wavenumber: 3050, transmittance: 25, shape: 'broad', width: 220, label: 'O-H acid' },
  { wavenumber: 1712, transmittance: 10, shape: 'sharp', width: 35, label: 'C=O' },
  { wavenumber: 1290, transmittance: 28, shape: 'sharp', width: 45, label: 'C-O' },
]);
const scene = buildIrSpectrumScene(ir, { theme: 'blueprint-cad' });
return { layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'buildMsSpectrumScene',
            groupId: 'graphics-organic',
            name: 'buildMsSpectrumScene',
            title: 'buildMsSpectrumScene(spectrum, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Dựng biểu đồ phổ khối lượng MS tô đậm mảnh ion phân tử [M]+ và đỉnh cơ sở (100%).',
            definition: 'Gắn nhãn trực tiếp giá trị m/z và công thức ion trên từng cột cường độ.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'SceneIR phổ MS' }],
            relatedApis: [{ name: 'analyzeMsSpectrum', targetId: 'analyzeMsSpectrum', note: 'Phân tích mảnh MS' }],
            syntax: {
              signature: 'buildMsSpectrumScene(spectrum: MsSpectrumEntity, options?: SceneBuilderOptions): SceneIR',
              parameters: [
                { name: 'spectrum', type: 'MsSpectrumEntity', required: true, description: 'Thực thể phổ MS.' },
                { name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Kích thước và theme.' },
              ],
              returnType: 'SceneIR',
            },
            defaultTab: 'svg',
            exampleCode: `import { createMsSpectrum } from 'fastorganicchemistry';
import { buildMsSpectrumScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const ms = createMsSpectrum('msEtAc', 'Ethyl acetate', [
  { mz: 29, intensity: 26, formula: 'C2H5+' },
  { mz: 43, intensity: 100, formula: 'CH3CO+' },
  { mz: 61, intensity: 24, formula: 'CH3COOH2+' },
  { mz: 70, intensity: 16 },
  { mz: 88, intensity: 18, isMolecularIon: true },
]);
const scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });
return { molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'buildMechanismScene',
            groupId: 'graphics-organic',
            name: 'buildMechanismScene',
            title: 'buildMechanismScene(mechanism, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Dựng sơ đồ đa lớp cho cơ chế Markovnikov, Zaitsev, ester hóa, xà phòng hóa, micelle xà phòng, mạch polymer và chuỗi chuyển hóa.',
            definition: 'Chấp nhận tên cơ chế chuẩn, ReactionSchemeEntity hoặc PolymerEntity.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'SceneIR cơ chế & sơ đồ' }],
            relatedApis: [{ name: 'createReactionScheme', targetId: 'createReactionScheme', note: 'Tạo chuỗi phản ứng riêng' }],
            syntax: {
              signature: 'buildMechanismScene(mechanism: MechanismDiagramType | ReactionSchemeEntity | PolymerEntity, options?: SceneBuilderOptions): SceneIR',
              parameters: [
                { name: 'mechanism', type: 'MechanismDiagramType | ReactionSchemeEntity | PolymerEntity', required: true, description: 'Loại sơ đồ ("markovnikov", "zaitsev", "fischer-esterification", "saponification", "micelle", "polymer-chain", "conversion-chain") hoặc thực thể.' },
                { name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Tùy chọn theme và kích thước.' },
              ],
              returnType: 'SceneIR',
            },
            defaultTab: 'svg',
            exampleCode: `import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const scene = buildMechanismScene('micelle', { theme: 'nordic-textbook' });
return { layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
        ],
      },
      {
        id: 'graphics-scene',
        name: 'Tiện ích Dựng SceneIR & Hệ tọa độ (./ir)',
        description: 'Các hàm bắt buộc theo chuẩn guide-003 Mục 5.2 để xây dựng, ánh xạ tọa độ và tương tác với SceneIR.',
        items: [
          {
            id: 'createSceneBuilder',
            groupId: 'graphics-scene',
            name: 'createSceneBuilder',
            title: 'createSceneBuilder(options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Trình dựng fluent API cho phép xếp lớp tùy chỉnh (line, polyline, circle, rect, arrow, text + LaTeX) tạo SceneIR bất biến.',
            definition: 'Tự động thu thập toàn bộ nhãn latexLabels từ mọi layer.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Fluent SceneIR builder' }],
            relatedApis: [{ name: 'buildScene', targetId: 'buildScene', note: 'Hàm dựng nhanh từ thực thể' }],
            syntax: {
              signature: 'createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder',
              parameters: [{ name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Kích thước, theme, showAxes, grid.' }],
              returnType: 'SceneBuilder',
            },
            defaultTab: 'svg',
            exampleCode: `import { createSceneBuilder } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const scene = createSceneBuilder({ width: 540, height: 300, theme: 'sgk-vietnam', showAxes: true, grid: true })
  .setViewport({ x: [0, 6], y: [0, 100] })
  .addPolyline({ id: 'yield-curve', points: [[0, 0], [1, 32], [2, 51], [3, 61], [4, 65], [5, 66.5], [6, 66.7]], stroke: '#1D4ED8', width: 2.5 })
  .addText({ id: 'lbl', at: [3.6, 74], text: 'Cân bằng ester hóa (H ≈ 66.7%)', latex: 'K_c = 4 \\Rightarrow H_{\\max} = 66.7\\%' })
  .build();
return { layerCount: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'buildScene',
            groupId: 'graphics-scene',
            name: 'buildScene',
            title: 'buildScene(input, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Hàm đa hình dựng trực tiếp SceneIR từ mảng SceneLayer, phân tử, phổ IR/MS, polymer hoặc chuỗi phản ứng.',
            definition: 'Điểm vào thống nhất giống fastgeo/fastgraph/faststats để @webdocs/scene-renderer gọi đồng bộ.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Polymorphic scene builder' }],
            relatedApis: [{ name: 'createSceneBuilder', targetId: 'createSceneBuilder', note: 'Dựng thủ công từng primitive' }],
            syntax: {
              signature: 'buildScene(input, options?): SceneIR',
              parameters: [
                { name: 'input', type: 'SceneLayer[] | OrganicMoleculeEntity | IrSpectrumEntity | MsSpectrumEntity | ReactionSchemeEntity | PolymerEntity', required: true, description: 'Thực thể đầu vào.' },
                { name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Tùy chọn kích thước và theme.' },
              ],
              returnType: 'SceneIR',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const glycine = createPresetMolecule('gly1', 'glycine');
const scene = buildScene(glycine, { theme: 'swiss-editorial' });
return { theme: scene.theme, layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fitViewport',
            groupId: 'graphics-scene',
            name: 'fitViewport',
            title: 'fitViewport(bounds, options)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo cấu hình SceneViewport ánh xạ miền dữ liệu [xMin, xMax] × [yMin, yMax] sang khung pixel.',
            definition: 'Hỗ trợ cả trục đảo chiều (ví dụ phổ IR từ 4000 xuống 400 cm⁻¹).',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Toán học viewport' }],
            relatedApis: [{ name: 'toViewportPoint', targetId: 'toViewportPoint', note: 'Đổi điểm dữ liệu sang pixel' }],
            syntax: {
              signature: 'fitViewport(bounds: ViewportBounds, options: { width: number; height: number; padding? }): SceneViewport',
              parameters: [
                { name: 'bounds', type: 'ViewportBounds', required: true, description: 'Giới hạn x và y.' },
                { name: 'options', type: '{ width, height, padding? }', required: true, description: 'Kích thước khung pixel.' },
              ],
              returnType: 'SceneViewport',
            },
            defaultTab: 'metrics',
            exampleCode: `import { fitViewport } from 'fastorganicchemistry/ir';
return fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });`,
          },
          {
            id: 'toViewportPoint',
            groupId: 'graphics-scene',
            name: 'toViewportPoint',
            title: 'toViewportPoint(point, viewport)',
            kind: 'function',
            subpath: './ir',
            summary: 'Biến đổi tọa độ dữ liệu (x, y) sang tọa độ pixel màn hình (px, py) chính xác theo padding.',
            definition: 'Đảo trục y tự động theo chuẩn đồ họa SVG/Canvas.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Chuyển đổi tọa độ' }],
            relatedApis: [{ name: 'fitViewport', targetId: 'fitViewport', note: 'Tạo viewport' }],
            syntax: {
              signature: 'toViewportPoint(point: Point2D, viewport: SceneViewport): Point2D',
              parameters: [
                { name: 'point', type: 'Point2D', required: true, description: 'Điểm dữ liệu [x, y].' },
                { name: 'viewport', type: 'SceneViewport', required: true, description: 'SceneViewport đích.' },
              ],
              returnType: 'Point2D',
            },
            defaultTab: 'metrics',
            exampleCode: `import { fitViewport, toViewportPoint } from 'fastorganicchemistry/ir';
const vp = fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });
const pt = toViewportPoint([1715, 15], vp);
return { wavenumberCm: 1715, transmittancePct: 15, pixelX: pt[0], pixelY: pt[1] };`,
          },
          {
            id: 'niceTicks',
            groupId: 'graphics-scene',
            name: 'niceTicks',
            title: 'niceTicks(min, max, targetCount?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Sinh các vạch chia trục đẹp (bội 1, 2, 5, 10) cho đồ thị phổ IR/MS và đường cong động học.',
            definition: 'Tránh nhãn trục thập phân lẻ khó đọc trên biểu đồ khoa học.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Chia vạch trục tọa độ' }],
            relatedApis: [{ name: 'axesLayer', targetId: 'axesLayer', note: 'Dùng niceTicks dựng lưới trục' }],
            syntax: {
              signature: 'niceTicks(min: number, max: number, targetCount?: number): readonly number[]',
              parameters: [
                { name: 'min', type: 'number', required: true, description: 'Giá trị nhỏ nhất.' },
                { name: 'max', type: 'number', required: true, description: 'Giá trị lớn nhất.' },
                { name: 'targetCount', type: 'number', required: false, description: 'Số khoảng chia mong muốn.' },
              ],
              returnType: 'readonly number[]',
            },
            defaultTab: 'metrics',
            exampleCode: `import { niceTicks } from 'fastorganicchemistry/ir';
const irTicks = niceTicks(400, 4000, 6);
return { irTicks: irTicks.join(', '), count: irTicks.length };`,
          },
          {
            id: 'axesLayer',
            groupId: 'graphics-scene',
            name: 'axesLayer',
            title: 'axesLayer(viewport, theme?, options?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo SceneLayer chứa lưới tọa độ, trục x/y, vạch chia niceTicks và nhãn trục.',
            definition: 'Dùng chung cho đồ thị phổ IR, phổ MS và biểu đồ phản ứng hữu cơ.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Lớp hệ trục' }],
            relatedApis: [{ name: 'legendLayer', targetId: 'legendLayer', note: 'Lớp chú giải' }],
            syntax: {
              signature: 'axesLayer(viewport: SceneViewport, theme?: ThemeId | ThemeSpec, options?): SceneLayer',
              parameters: [
                { name: 'viewport', type: 'SceneViewport', required: true, description: 'Viewport đồ thị.' },
                { name: 'theme', type: 'ThemeId | ThemeSpec', required: false, description: 'Theme hiển thị.' },
              ],
              returnType: 'SceneLayer',
            },
            defaultTab: 'svg',
            exampleCode: `import { axesLayer, buildScene, fitViewport } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const vp = fitViewport({ x: [0, 100], y: [0, 100] }, { width: 520, height: 280 });
const layer = axesLayer(vp, 'sgk-vietnam', { xLabel: 'm/z', yLabel: 'Cường độ (%)' });
const scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });
return { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'legendLayer',
            groupId: 'graphics-scene',
            name: 'legendLayer',
            title: 'legendLayer(entries, viewport, theme?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo lớp chú giải màu (SceneLayer) đặt gọn ở góc trên bên phải đồ thị.',
            definition: 'Hỗ trợ biểu diễn nhiều chuỗi phản ứng hoặc dải phổ trên cùng một SceneIR.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Lớp chú giải' }],
            relatedApis: [{ name: 'axesLayer', targetId: 'axesLayer', note: 'Lớp hệ trục' }],
            syntax: {
              signature: 'legendLayer(entries, viewport: SceneViewport, theme?): SceneLayer',
              parameters: [
                { name: 'entries', type: 'readonly { label: string; color: string }[]', required: true, description: 'Danh sách mục chú giải.' },
                { name: 'viewport', type: 'SceneViewport', required: true, description: 'SceneViewport.' },
              ],
              returnType: 'SceneLayer',
            },
            defaultTab: 'svg',
            exampleCode: `import { axesLayer, buildScene, fitViewport, legendLayer } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 260 });
const scene = buildScene(
  [
    axesLayer(vp, 'sgk-vietnam'),
    legendLayer([
      { label: 'Sản phẩm chính (Markovnikov)', color: '#1D4ED8' },
      { label: 'Sản phẩm phụ', color: '#C2410C' },
    ], vp, 'sgk-vietnam'),
  ],
  { width: 520, height: 260, bounds: vp.bounds },
);
return { layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'hitTestScene',
            groupId: 'graphics-scene',
            name: 'hitTestScene',
            title: 'hitTestScene(scene, pixelPoint, tolerancePx?)',
            kind: 'function',
            subpath: './ir',
            summary: 'Dò tìm primitive (nguyên tử, liên kết, nhãn) tại tọa độ con trỏ pixel trên SceneIR để tương tác chọn đối tượng.',
            definition: 'Duyệt ngược từ lớp trên cùng xuống dưới và trả về { layerId, primitiveId, type } hoặc null.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Tương tác chọn phần tử' }],
            relatedApis: [{ name: 'getSceneLatexLabels', targetId: 'getSceneLatexLabels', note: 'Lấy danh sách nhãn LaTeX' }],
            syntax: {
              signature: 'hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitResult | null',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'SceneIR đã dựng.' },
                { name: 'pixelPoint', type: 'Point2D', required: true, description: 'Tọa độ con trỏ [px, py].' },
              ],
              returnType: 'HitResult | null',
            },
            defaultTab: 'metrics',
            exampleCode: `import { buildMechanismScene, hitTestScene } from 'fastorganicchemistry/ir';
const scene = buildMechanismScene('micelle');
const hit = hitTestScene(scene, [310, 180], 45);
return hit ?? { hit: 'none' };`,
          },
          {
            id: 'getSceneLatexLabels',
            groupId: 'graphics-scene',
            name: 'getSceneLatexLabels',
            title: 'getSceneLatexLabels(scene)',
            kind: 'function',
            subpath: './ir',
            summary: 'Trích xuất danh sách tất cả nhãn công thức KaTeX/LaTeX trong SceneIR để tầng Studio kết xuất lớp toán học sắc nét.',
            definition: 'Đảm bảo khả năng tách lớp text thuần và nhãn KaTeX chuẩn xác.',
            modules: [{ name: 'fastorganicchemistry/ir', purpose: 'Trích xuất nhãn KaTeX' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'buildMechanismScene', note: 'Dựng sơ đồ có nhãn KaTeX' }],
            syntax: {
              signature: 'getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[]',
              parameters: [{ name: 'scene', type: 'SceneIR', required: true, description: 'SceneIR cần trích xuất.' }],
              returnType: 'readonly SceneLatexLabel[]',
            },
            defaultTab: 'table',
            exampleCode: `import { buildMechanismScene, getSceneLatexLabels } from 'fastorganicchemistry/ir';
import { createDataTable } from 'fastorganicchemistry/serialization';
const scene = buildMechanismScene('fischer-esterification');
const labels = getSceneLatexLabels(scene);
const table = createDataTable(
  'Nhãn KaTeX trong SceneIR',
  [
    { key: 'id', label: 'ID' },
    { key: 'layerId', label: 'Layer' },
    { key: 'latex', label: 'Biểu thức LaTeX' },
  ],
  labels.map((l) => ({ id: l.id, layerId: l.layerId, latex: l.latex })),
);
return { count: labels.length, table };`,
          },
        ],
      },
      {
        id: 'graphics-render',
        name: 'Driver Xuất Đồ họa (./svg, ./canvas)',
        description: 'Driver thuần đọc SceneIR để xuất chuỗi SVG an toàn (XSS-safe) hoặc vẽ trực tiếp lên HTML5 Canvas 2D.',
        items: [
          {
            id: 'renderSvg',
            groupId: 'graphics-render',
            name: 'renderSvg',
            title: 'renderSvg(scene, options?)',
            kind: 'function',
            subpath: './svg',
            summary: 'Kết xuất SceneIR thành chuỗi SVG sạch chuẩn XML kèm nhóm <g data-layer="...">, không chứa script nội tuyến.',
            definition: 'Chạy được cả trên Node.js SSR, Web Worker lẫn trình duyệt.',
            modules: [{ name: 'fastorganicchemistry/svg', purpose: 'SVG renderer' }],
            relatedApis: [{ name: 'SvgDriver', targetId: 'SvgDriver', note: 'Đối tượng Driver chuẩn' }],
            syntax: {
              signature: 'renderSvg(scene: SceneIR, options?: SvgRenderOptions): string',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'SceneIR đầu vào.' },
                { name: 'options', type: 'SvgRenderOptions', required: false, description: 'Tùy chọn background, className, decimals.' },
              ],
              returnType: 'string',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const scene = buildMoleculeScene(createPresetMolecule('ac1', 'acetic-acid'), { theme: 'sgk-vietnam' });
const svg = renderSvg(scene);
return { svgBytes: svg.length, scene, svg };`,
          },
          {
            id: 'SvgDriver',
            groupId: 'graphics-render',
            name: 'SvgDriver',
            title: 'SvgDriver',
            kind: 'driver',
            subpath: './svg',
            summary: 'Driver bất biến triển khai giao diện chuẩn { name: "svg", render(scene, options?) }.',
            definition: 'Cho phép hoán đổi driver thống nhất với CanvasDriver trong tầng renderer.',
            modules: [{ name: 'fastorganicchemistry/svg', purpose: 'SVG Driver object' }],
            relatedApis: [{ name: 'CanvasDriver', targetId: 'CanvasDriver', note: 'Canvas 2D Driver' }],
            syntax: { signature: 'const SvgDriver: Readonly<{ name: "svg"; render: typeof renderSvg }>', parameters: [] },
            defaultTab: 'svg',
            exampleCode: `import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { SvgDriver } from 'fastorganicchemistry/svg';
const scene = buildMechanismScene('markovnikov', { theme: 'ams-classic' });
return { driver: SvgDriver.name, scene, svg: SvgDriver.render(scene) };`,
          },
          {
            id: 'renderCanvas',
            groupId: 'graphics-render',
            name: 'renderCanvas',
            title: 'renderCanvas(scene, ctx, options?)',
            kind: 'function',
            subpath: './canvas',
            summary: 'Vẽ toàn bộ các lớp SceneIR trực tiếp lên ngữ cảnh Canvas 2D (hỗ trợ DPR cho màn hình Retina).',
            definition: 'Không truy cập DOM trực tiếp; chỉ nhận đối tượng CanvasLike2DContext thuần.',
            modules: [{ name: 'fastorganicchemistry/canvas', purpose: 'Canvas 2D renderer' }],
            relatedApis: [{ name: 'CanvasDriver', targetId: 'CanvasDriver', note: 'Driver Canvas chuẩn' }],
            syntax: {
              signature: 'renderCanvas(scene: SceneIR, ctx: CanvasLike2DContext, options?: CanvasRenderOptions): void',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'SceneIR cần vẽ.' },
                { name: 'ctx', type: 'CanvasLike2DContext', required: true, description: 'Ngữ cảnh CanvasRenderingContext2D.' },
              ],
              returnType: 'void',
            },
            defaultTab: 'canvas',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderCanvas } from 'fastorganicchemistry/canvas';
const scene = buildMoleculeScene(createPresetMolecule('an1', 'aniline'), { theme: 'cinema-dark' });
return { driverReady: typeof renderCanvas === 'function', width: scene.width, height: scene.height, scene };`,
          },
          {
            id: 'CanvasDriver',
            groupId: 'graphics-render',
            name: 'CanvasDriver',
            title: 'CanvasDriver',
            kind: 'driver',
            subpath: './canvas',
            summary: 'Driver bất biến { name: "canvas", render(scene, ctx, options?) } tương thích 100% với Tab Canvas của JSAtlas.',
            definition: 'Trực tiếp vẽ cấu trúc phân tử, phổ IR/MS và cơ chế lên phần tử <canvas>.',
            modules: [{ name: 'fastorganicchemistry/canvas', purpose: 'Canvas Driver object' }],
            relatedApis: [{ name: 'SvgDriver', targetId: 'SvgDriver', note: 'SVG Driver' }],
            syntax: { signature: 'const CanvasDriver: Readonly<{ name: "canvas"; render: typeof renderCanvas }>', parameters: [] },
            defaultTab: 'canvas',
            exampleCode: `import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { CanvasDriver } from 'fastorganicchemistry/canvas';
const scene = buildMechanismScene('saponification', { theme: 'nordic-textbook' });
return { driver: CanvasDriver.name, layers: scene.layers.length, scene };`,
          },
        ],
      },
      {
        id: 'graphics-tables-exports',
        name: 'Bảng Dữ liệu & Xuất CSV / Markdown (./serialization)',
        description: 'Tạo bảng dữ liệu bất biến và chuyển đổi sang CSV, Markdown phục vụ bài giảng và báo cáo.',
        items: [
          {
            id: 'createDataTable',
            groupId: 'graphics-tables-exports',
            name: 'createDataTable',
            title: 'createDataTable(title, columns, rows)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Khởi tạo đối tượng DataTable bất biến hiển thị trực tiếp trên Tab Table của JSAtlas.',
            definition: 'Định nghĩa cột, căn lề trái/phải/giữa và các dòng dữ liệu có kiểu rõ ràng.',
            modules: [{ name: 'fastorganicchemistry/serialization', purpose: 'Tạo bảng dữ liệu' }],
            relatedApis: [{ name: 'toCsv', targetId: 'toCsv', note: 'Xuất CSV' }, { name: 'toMarkdownTable', targetId: 'toMarkdownTable', note: 'Xuất bảng Markdown' }],
            syntax: {
              signature: 'createDataTable(title: string, columns: readonly DataTableColumn[], rows): DataTable',
              parameters: [
                { name: 'title', type: 'string', required: true, description: 'Tiêu đề bảng.' },
                { name: 'columns', type: 'readonly DataTableColumn[]', required: true, description: 'Định nghĩa cột.' },
                { name: 'rows', type: 'readonly Record<string, ...>[]', required: true, description: 'Dữ liệu hàng.' },
              ],
              returnType: 'DataTable',
            },
            defaultTab: 'table',
            exampleCode: `import { createDataTable } from 'fastorganicchemistry/serialization';
return createDataTable(
  'So sánh Carbohydrate trọng tâm',
  [
    { key: 'name', label: 'Carbohydrate' },
    { key: 'formula', label: 'Công thức' },
    { key: 'tollens', label: 'Tráng bạc' },
    { key: 'br2', label: 'Mất màu Br2' },
  ],
  [
    { name: 'Glucose', formula: 'C6H12O6', tollens: 'Có', br2: 'Có' },
    { name: 'Fructose', formula: 'C6H12O6', tollens: 'Có', br2: 'Không' },
    { name: 'Saccharose', formula: 'C12H22O11', tollens: 'Không', br2: 'Không' },
    { name: 'Maltose', formula: 'C12H22O11', tollens: 'Có', br2: 'Có' },
  ],
);`,
          },
          {
            id: 'toCsv',
            groupId: 'graphics-tables-exports',
            name: 'toCsv',
            title: 'toCsv(table)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Xuất đối tượng DataTable sang chuỗi CSV chuẩn RFC 4180 (tự động escape dấu phẩy và ngoặc kép).',
            definition: 'Hữu ích khi tải kết quả tính toán hữu cơ về Excel/Sheets.',
            modules: [{ name: 'fastorganicchemistry/serialization', purpose: 'Xuất CSV' }],
            relatedApis: [{ name: 'createDataTable', targetId: 'createDataTable', note: 'Tạo DataTable' }],
            syntax: {
              signature: 'toCsv(table: DataTable): string',
              parameters: [{ name: 'table', type: 'DataTable', required: true, description: 'Bảng dữ liệu đầu vào.' }],
              returnType: 'string',
            },
            defaultTab: 'json',
            exampleCode: `import { createDataTable, toCsv } from 'fastorganicchemistry/serialization';
const table = createDataTable('Polymer phổ biến', [
  { key: 'code', label: 'Ký hiệu' },
  { key: 'unitMass', label: 'M mắt xích', align: 'right' },
], [
  { code: 'PE', unitMass: 28 },
  { code: 'PVC', unitMass: 62.5 },
  { code: 'PS', unitMass: 104 },
]);
return { csv: toCsv(table), table };`,
          },
          {
            id: 'toMarkdownTable',
            groupId: 'graphics-tables-exports',
            name: 'toMarkdownTable',
            title: 'toMarkdownTable(table)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Xuất DataTable sang bảng Markdown GFM giữ nguyên căn lề cột để nhúng trực tiếp vào MDX-Book-Studio.',
            definition: 'Hỗ trợ căn trái, phải và giữa theo thuộc tính align của cột.',
            modules: [{ name: 'fastorganicchemistry/serialization', purpose: 'Xuất Markdown' }],
            relatedApis: [{ name: 'createDataTable', targetId: 'createDataTable', note: 'Tạo DataTable' }],
            syntax: {
              signature: 'toMarkdownTable(table: DataTable): string',
              parameters: [{ name: 'table', type: 'DataTable', required: true, description: 'Bảng dữ liệu đầu vào.' }],
              returnType: 'string',
            },
            defaultTab: 'json',
            exampleCode: `import { createDataTable, toMarkdownTable } from 'fastorganicchemistry/serialization';
const table = createDataTable('Tính base Amine', [
  { key: 'name', label: 'Amine' },
  { key: 'pKb', label: 'pKb', align: 'right' },
], [
  { name: 'Dimethylamine', pKb: 3.27 },
  { name: 'Methylamine', pKb: 3.36 },
  { name: 'Aniline', pKb: 9.37 },
]);
return { markdown: toMarkdownTable(table), table };`,
          },
        ],
      },
    ],
  },
  {
    id: 'pillar-6-errors',
    scope: 'public',
    name: '6. Lỗi, Kiểm định & Chẩn đoán',
    description: 'Hệ thống 12 mã lỗi chuẩn ErrorCode, lớp FastOrganicChemistryError, type guard và tuần tự hóa bảo toàn BigInt / số đặc biệt.',
    groups: [
      {
        id: 'errors-serialization',
        name: '12 Mã Lỗi Chuẩn & Tuần tự hóa JSON v2.0',
        description: 'Cơ chế fail-fast chuẩn hóa và đóng gói/giải mã dữ liệu qua encodeJson / decodeJson.',
        items: [
          {
            id: 'FAST_ORGANIC_CHEMISTRY_ERROR_CODES',
            groupId: 'errors-serialization',
            name: 'FAST_ORGANIC_CHEMISTRY_ERROR_CODES',
            title: 'FAST_ORGANIC_CHEMISTRY_ERROR_CODES',
            kind: 'const',
            subpath: './errors',
            summary: 'Mảng bất biến chứa đúng 12 mã lỗi chuẩn dùng chung toàn hệ sinh thái js-compute-packages.',
            definition: 'Bao gồm INVALID_OPTION, INVALID_ID, MISSING_FIELD, NOT_FOUND, DUPLICATE_ID, WRONG_KIND, INVALID_INPUT, PARSE_ERROR, COMPUTATION_FAILED, LIMIT_EXCEEDED, ABORTED, IO_ERROR.',
            modules: [{ name: 'fastorganicchemistry/errors', purpose: 'Danh mục 12 mã lỗi' }],
            relatedApis: [{ name: 'FastOrganicChemistryError', targetId: 'FastOrganicChemistryError', note: 'Lớp lỗi chính' }],
            syntax: { signature: 'const FAST_ORGANIC_CHEMISTRY_ERROR_CODES: readonly ErrorCode[]', parameters: [] },
            defaultTab: 'metrics',
            exampleCode: `import { FAST_ORGANIC_CHEMISTRY_ERROR_CODES } from 'fastorganicchemistry/errors';
return { totalCodes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.length, codes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.join(', ') };`,
          },
          {
            id: 'FastOrganicChemistryError',
            groupId: 'errors-serialization',
            name: 'FastOrganicChemistryError',
            title: 'FastOrganicChemistryError',
            kind: 'class',
            subpath: './errors',
            summary: 'Lớp lỗi bất biến mang code, operation, details và thông điệp chuẩn "[CODE] operation: message".',
            definition: 'Tự động đóng băng cả thực thể lỗi lẫn trường details.',
            modules: [{ name: 'fastorganicchemistry/errors', purpose: 'Lớp lỗi chuẩn' }],
            relatedApis: [{ name: 'isFastOrganicChemistryError', targetId: 'isFastOrganicChemistryError', note: 'Type guard kiểm tra lỗi' }],
            syntax: {
              signature: 'new FastOrganicChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)',
              parameters: [
                { name: 'code', type: 'ErrorCode', required: true, description: 'Một trong 12 mã lỗi chuẩn.' },
                { name: 'operation', type: 'string', required: true, description: 'Tên hàm phát sinh lỗi.' },
                { name: 'message', type: 'string', required: true, description: 'Mô tả chi tiết lỗi.' },
              ],
              returnType: 'FastOrganicChemistryError',
            },
            defaultTab: 'metrics',
            exampleCode: `import { FastOrganicChemistryError, isFastOrganicChemistryError } from 'fastorganicchemistry/errors';
const err = new FastOrganicChemistryError('INVALID_INPUT', 'createOrganicFormula', 'Số H vượt quá hóa trị carbon', { field: 'H', received: 99 });
return { code: err.code, operation: err.operation, message: err.message, isPkgError: isFastOrganicChemistryError(err) };`,
          },
          {
            id: 'isFastOrganicChemistryError',
            groupId: 'errors-serialization',
            name: 'isFastOrganicChemistryError',
            title: 'isFastOrganicChemistryError(value)',
            kind: 'function',
            subpath: './errors',
            summary: 'Type guard thu hẹp ngoại lệ bất kỳ về FastOrganicChemistryError để xử lý an toàn theo mã lỗi.',
            definition: 'Khuyên dùng trong khối try/catch thay vì kiểm tra message chuỗi.',
            modules: [{ name: 'fastorganicchemistry/errors', purpose: 'Type guard lỗi' }],
            relatedApis: [{ name: 'isFastOrganicChemistryErrorCode', targetId: 'isFastOrganicChemistryErrorCode', note: 'Kiểm tra chuỗi mã lỗi' }],
            syntax: {
              signature: 'isFastOrganicChemistryError(value: unknown): value is FastOrganicChemistryError',
              parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Giá trị bắt được trong catch.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { createOrganicFormula } from 'fastorganicchemistry';
import { isFastOrganicChemistryError } from 'fastorganicchemistry/errors';
try {
  createOrganicFormula('99invalid', { C: 2, H: 6 });
} catch (err) {
  if (isFastOrganicChemistryError(err)) {
    return { caught: true, code: err.code, message: err.message };
  }
}
return { caught: false };`,
          },
          {
            id: 'isFastOrganicChemistryErrorCode',
            groupId: 'errors-serialization',
            name: 'isFastOrganicChemistryErrorCode',
            title: 'isFastOrganicChemistryErrorCode(value)',
            kind: 'function',
            subpath: './errors',
            summary: 'Kiểm tra một giá trị bất kỳ có thuộc tập 12 mã ErrorCode hợp lệ hay không.',
            definition: 'Hữu ích khi kiểm định payload lỗi nhận từ Worker hoặc JSON.',
            modules: [{ name: 'fastorganicchemistry/errors', purpose: 'Kiểm tra mã lỗi' }],
            relatedApis: [{ name: 'FAST_ORGANIC_CHEMISTRY_ERROR_CODES', targetId: 'FAST_ORGANIC_CHEMISTRY_ERROR_CODES', note: 'Danh sách 12 mã lỗi' }],
            syntax: {
              signature: 'isFastOrganicChemistryErrorCode(value: unknown): value is ErrorCode',
              parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Chuỗi cần kiểm tra.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { isFastOrganicChemistryErrorCode } from 'fastorganicchemistry/errors';
return {
  validCode: isFastOrganicChemistryErrorCode('COMPUTATION_FAILED'),
  invalidCode: isFastOrganicChemistryErrorCode('SOME_RANDOM_ERR'),
};`,
          },
          {
            id: 'encodeJson',
            groupId: 'errors-serialization',
            name: 'encodeJson',
            title: 'encodeJson(target)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Tuần tự hóa đối tượng kèm phong bì schemaVersion "2.0", bảo toàn nguyên vẹn BigInt và NaN/Infinity/-Infinity.',
            definition: 'Chuyển đổi BigRat (bigint) và số đặc biệt sang định dạng có thẻ __type để truyền qua mạng/Worker.',
            modules: [{ name: 'fastorganicchemistry/serialization', purpose: 'Mã hóa JSON v2.0' }],
            relatedApis: [{ name: 'decodeJson', targetId: 'decodeJson', note: 'Giải mã khôi phục kiểu gốc' }],
            syntax: {
              signature: 'encodeJson(target: unknown): string',
              parameters: [{ name: 'target', type: 'unknown', required: true, description: 'Bất kỳ kết quả hoặc thực thể nào của gói.' }],
              returnType: 'string',
            },
            defaultTab: 'json',
            exampleCode: `import { determineEmpiricalFormula } from 'fastorganicchemistry';
import { encodeJson } from 'fastorganicchemistry/serialization';
const emp = determineEmpiricalFormula({ mode: 'percent', percentC: 54.55, percentH: 9.09, percentO: 36.36 });
const encoded = encodeJson({ emp, infCheck: Number.POSITIVE_INFINITY });
return { bytes: encoded.length, preview: encoded.slice(0, 180) + '...' };`,
          },
          {
            id: 'decodeJson',
            groupId: 'errors-serialization',
            name: 'decodeJson',
            title: 'decodeJson(json)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Giải mã chuỗi JSON từ encodeJson, khôi phục nguyên kiểu bigint, NaN/Infinity và đóng băng deepFreeze.',
            definition: 'Kiểm định chặt chẽ schemaVersion === "2.0" và package === "fastorganicchemistry", ném PARSE_ERROR nếu sai.',
            modules: [{ name: 'fastorganicchemistry/serialization', purpose: 'Giải mã JSON v2.0' }],
            relatedApis: [{ name: 'encodeJson', targetId: 'encodeJson', note: 'Mã hóa JSON v2.0' }],
            syntax: {
              signature: 'decodeJson<T = unknown>(json: string): Readonly<T>',
              parameters: [{ name: 'json', type: 'string', required: true, description: 'Chuỗi JSON đã mã hóa bởi encodeJson.' }],
              returnType: 'Readonly<T>',
            },
            defaultTab: 'metrics',
            exampleCode: `import { decodeJson, encodeJson } from 'fastorganicchemistry/serialization';
const json = encodeJson({ ratio: { num: 3n, den: 4n }, inf: Number.POSITIVE_INFINITY });
const restored = decodeJson(json);
return {
  ratioNumType: typeof restored.ratio.num,
  ratioNum: restored.ratio.num,
  isInfRestored: restored.inf === Number.POSITIVE_INFINITY,
  isFrozen: Object.isFrozen(restored),
};`,
          },
        ],
      },
    ],
  },
  {
    id: 'pillar-7-types',
    scope: 'internal',
    name: '7. Hợp đồng TypeScript',
    description: 'Các kiểu dữ liệu lõi, hợp đồng thực thể hữu cơ, SceneIR và ThemeSpec xuất từ subpath ./types (compile-time contracts).',
    groups: [
      {
        id: 'types-options',
        name: 'Hợp đồng Lõi, Ngữ cảnh & Thực thể (./types)',
        description: 'Kiểu BaseEntity, MathValue, BigRat, OrganicFormulaEntity, OrganicMoleculeEntity, SceneIR, ThemeSpec và DataTable.',
        items: [
          {
            id: 'type-OrganicMoleculeEntity',
            groupId: 'types-options',
            name: 'OrganicMoleculeEntity',
            title: 'interface OrganicMoleculeEntity',
            kind: 'type',
            subpath: './types',
            summary: 'Hợp đồng TypeScript cho thực thể phân tử hữu cơ 2D bất biến gồm atoms, bonds, functionalGroups và aromaticRings.',
            definition: 'Kế thừa BaseEntity<"organic-molecule"> với toàn bộ thuộc tính readonly.',
            modules: [{ name: 'fastorganicchemistry/types', purpose: 'TypeScript contract' }],
            relatedApis: [{ name: 'createOrganicMolecule', targetId: 'createOrganicMolecule', note: 'Factory tạo thực thể khớp kiểu này' }],
            syntax: { signature: 'interface OrganicMoleculeEntity extends BaseEntity<"organic-molecule">', parameters: [] },
            defaultTab: 'json',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
const mol = createPresetMolecule('benz1', 'benzene');
return { kind: mol.kind, id: mol.id, atomCount: mol.atoms.length, bondCount: mol.bonds.length, frozen: Object.isFrozen(mol) };`,
          },
          {
            id: 'type-SceneIR',
            groupId: 'types-options',
            name: 'SceneIR',
            title: 'interface SceneIR',
            kind: 'type',
            subpath: './types',
            summary: 'Hợp đồng đồ họa trung gian phiên bản 2.0 gồm width, height, theme, viewport, layers và latexLabels.',
            definition: 'Cầu nối bất biến tách biệt hoàn toàn lớp tính toán với SVG/Canvas/Studio renderer.',
            modules: [{ name: 'fastorganicchemistry/types', purpose: 'Hợp đồng đồ họa chung' }],
            relatedApis: [{ name: 'buildScene', targetId: 'buildScene', note: 'Hàm sinh SceneIR' }],
            syntax: { signature: 'interface SceneIR { readonly kind: "scene-ir"; readonly version: "2.0"; ... }', parameters: [] },
            defaultTab: 'svg',
            exampleCode: `import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const scene = buildMechanismScene('conversion-chain', { theme: 'sgk-vietnam' });
return { kind: scene.kind, version: scene.version, layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'type-ThemeSpec',
            groupId: 'types-options',
            name: 'ThemeSpec',
            title: 'interface ThemeSpec',
            kind: 'type',
            subpath: './types',
            summary: 'Hợp đồng đặc tả bảng màu chuẩn WCAG AA gồm id, meta (light/dark, printSafe, colorblindSafe) và 10 slots màu.',
            definition: 'Thống nhất trên toàn bộ gói fastgeo, fastcalc, fastgraph, faststats và fastorganicchemistry.',
            modules: [{ name: 'fastorganicchemistry/types', purpose: 'Hợp đồng Theme' }],
            relatedApis: [{ name: 'THEMES', targetId: 'THEMES', note: '12 ThemeSpec cài đặt sẵn' }],
            syntax: { signature: 'interface ThemeSpec { readonly id: ThemeId; readonly meta: ThemeMeta; readonly slots: ThemeSlots }', parameters: [] },
            defaultTab: 'swatches',
            exampleCode: `import { getTheme } from 'fastorganicchemistry/themes';
const spec = getTheme('obsidian-glass');
return { id: spec.id, mode: spec.meta.mode, swatches: [spec] };`,
          },
        ],
      },
    ],
  },
];
