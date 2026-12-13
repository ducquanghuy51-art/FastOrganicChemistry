import type { JsMajorGroup } from '../../types/atlas';

export const PILLARS_1_TO_3: JsMajorGroup[] = [
  {
    id: 'pillar-1-config',
    scope: 'public',
    name: '1. Cấu hình, Phiên bản & Ngữ cảnh',
    description: 'Quản lý phiên bản gói, thiết lập toàn cục và ngữ cảnh thực thi bất biến FastOrganicChemistryContext.',
    groups: [
      {
        id: 'config-context',
        name: 'Phiên bản & Ngữ cảnh thực thi',
        description: 'Kiểm soát phiên bản, độ chính xác số học và theme mặc định.',
        items: [
          {
            id: 'VERSION',
            groupId: 'config-context',
            name: 'VERSION',
            title: 'VERSION',
            kind: 'const',
            subpath: '.',
            summary: 'Chuỗi phiên bản ngữ nghĩa hiện hành của gói fastorganicchemistry.',
            definition: 'Hằng số chuỗi bất biến định danh phiên bản chuẩn 2.0.0 theo hệ sinh thái js-compute-packages.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Lối vào chính của gói' }],
            relatedApis: [{ name: 'VERSION_DATE', targetId: 'VERSION_DATE', note: 'Ngày phát hành phiên bản' }, { name: 'requireVersion', targetId: 'requireVersion', note: 'Kiểm tra phiên bản tối thiểu' }],
            syntax: { signature: 'const VERSION: "2.0.0"', parameters: [], returnType: '"2.0.0"' },
            defaultTab: 'metrics',
            exampleCode: `import { VERSION, VERSION_DATE } from 'fastorganicchemistry';
return { version: VERSION, releaseDate: VERSION_DATE };`,
          },
          {
            id: 'VERSION_DATE',
            groupId: 'config-context',
            name: 'VERSION_DATE',
            title: 'VERSION_DATE',
            kind: 'const',
            subpath: '.',
            summary: 'Ngày phát hành định dạng ISO YYYY-MM-DD của bản dựng hiện tại.',
            definition: 'Hằng số bất biến hỗ trợ truy vết lịch sử tương thích giữa các Studio.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Lối vào chính' }],
            relatedApis: [{ name: 'VERSION', targetId: 'VERSION', note: 'Số phiên bản semver' }],
            syntax: { signature: 'const VERSION_DATE: "2026-12-12"', parameters: [], returnType: 'string' },
            defaultTab: 'metrics',
            exampleCode: `import { VERSION_DATE } from 'fastorganicchemistry';
return { versionDate: VERSION_DATE };`,
          },
          {
            id: 'requireVersion',
            groupId: 'config-context',
            name: 'requireVersion',
            title: 'requireVersion(minVersion)',
            kind: 'function',
            subpath: '.',
            summary: 'Xác nhận phiên bản gói thỏa điều kiện tối thiểu, ném FastOrganicChemistryError nếu không đạt.',
            definition: 'So sánh ngữ nghĩa major.minor.patch với VERSION hiện tại và fail-fast nếu thấp hơn.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Kiểm định tương thích phiên bản' }],
            relatedApis: [{ name: 'VERSION', targetId: 'VERSION', note: 'Phiên bản hiện hành' }],
            syntax: {
              signature: 'requireVersion(minVersion: string): boolean',
              parameters: [{ name: 'minVersion', type: 'string', required: true, description: 'Chuỗi semver tối thiểu, ví dụ "2.0.0".' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { requireVersion, VERSION } from 'fastorganicchemistry';
const compatible = requireVersion('2.0.0');
return { currentVersion: VERSION, minRequired: '2.0.0', compatible };`,
          },
          {
            id: 'configureGlobal',
            groupId: 'config-context',
            name: 'configureGlobal',
            title: 'configureGlobal(options)',
            kind: 'function',
            subpath: '.',
            summary: 'Cập nhật thiết lập mặc định toàn cục (locale, theme, tolerance, precision) trả về bản sao đóng băng.',
            definition: 'Kiểm định khóa đầu vào nghiêm ngặt qua rejectUnknownKeys và trả về GlobalSetupState bất biến.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Cấu hình toàn cục' }],
            relatedApis: [{ name: 'getGlobalSetup', targetId: 'getGlobalSetup', note: 'Đọc cấu hình hiện tại' }],
            syntax: {
              signature: 'configureGlobal(options: GlobalSetupOptions): GlobalSetupState',
              parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: true, description: 'Tùy chọn locale, theme, tolerance, seed, angleUnit, precision.' }],
              returnType: 'GlobalSetupState',
            },
            defaultTab: 'metrics',
            exampleCode: `import { configureGlobal } from 'fastorganicchemistry';
const setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });
return setup;`,
          },
          {
            id: 'getGlobalSetup',
            groupId: 'config-context',
            name: 'getGlobalSetup',
            title: 'getGlobalSetup()',
            kind: 'function',
            subpath: '.',
            summary: 'Truy xuất đối tượng GlobalSetupState hiện hành (đã deepFreeze).',
            definition: 'Cho phép đọc cấu hình mặc định mà không thể sửa trực tiếp thuộc tính.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Đọc cấu hình toàn cục' }],
            relatedApis: [{ name: 'configureGlobal', targetId: 'configureGlobal', note: 'Cập nhật cấu hình' }],
            syntax: { signature: 'getGlobalSetup(): GlobalSetupState', parameters: [], returnType: 'GlobalSetupState' },
            defaultTab: 'metrics',
            exampleCode: `import { getGlobalSetup } from 'fastorganicchemistry';
const state = getGlobalSetup();
return { ...state, isFrozen: Object.isFrozen(state) };`,
          },
          {
            id: 'createContext',
            groupId: 'config-context',
            name: 'createContext',
            title: 'createContext(options?)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo ngữ cảnh cục bộ FastOrganicChemistryContext bất biến cho từng phiên tính toán thuần.',
            definition: 'Kế thừa các giá trị từ getGlobalSetup() và ghi đè cục bộ mà không gây tác dụng phụ toàn cục.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Quản lý ngữ cảnh cục bộ' }],
            relatedApis: [{ name: 'defaultContext', targetId: 'defaultContext', note: 'Ngữ cảnh mặc định' }],
            syntax: {
              signature: 'createContext(options?: GlobalSetupOptions): FastOrganicChemistryContext',
              parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: false, description: 'Tùy chọn ghi đè cục bộ.' }],
              returnType: 'FastOrganicChemistryContext',
            },
            defaultTab: 'metrics',
            exampleCode: `import { createContext } from 'fastorganicchemistry';
const ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 3 });
return { ...ctx, frozen: Object.isFrozen(ctx) };`,
          },
          {
            id: 'defaultContext',
            groupId: 'config-context',
            name: 'defaultContext',
            title: 'defaultContext',
            kind: 'const',
            subpath: '.',
            summary: 'Ngữ cảnh mặc định bất biến khởi tạo sẵn với theme sgk-vietnam và locale vi.',
            definition: 'Dùng trực tiếp khi không cần tùy biến thông số ngữ cảnh.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Ngữ cảnh mặc định' }],
            relatedApis: [{ name: 'createContext', targetId: 'createContext', note: 'Tạo ngữ cảnh riêng' }],
            syntax: { signature: 'const defaultContext: FastOrganicChemistryContext', parameters: [], returnType: 'FastOrganicChemistryContext' },
            defaultTab: 'metrics',
            exampleCode: `import { defaultContext } from 'fastorganicchemistry';
return defaultContext;`,
          },
        ],
      },
    ],
  },
  {
    id: 'pillar-2-data',
    scope: 'public',
    name: '2. Khởi tạo & Biến đổi Dữ liệu',
    description: 'Các hằng số hóa học chuẩn và hàm factory tạo thực thể hữu cơ bất biến (công thức, phân tử 2D, phổ IR/MS, polymer, chuỗi chuyển hóa).',
    groups: [
      {
        id: 'data-create',
        name: 'Thực thể Công thức & Phân tử 2D',
        description: 'Khởi tạo thực thể OrganicFormulaEntity, FunctionalGroupEntity, OrganicMoleculeEntity và hằng số.',
        items: [
          {
            id: 'ORGANIC_CONSTANTS',
            groupId: 'data-create',
            name: 'ORGANIC_CONSTANTS',
            title: 'ORGANIC_CONSTANTS',
            kind: 'const',
            subpath: '.',
            summary: 'Bảng nguyên tử khối chuẩn, thể tích mol đkc 24.79 L, góc liên kết sp/sp2/sp3 và dải phổ IR đặc trưng.',
            definition: 'Kho hằng số hóa học hữu cơ bất biến dùng chung cho mọi thuật toán tính toán định lượng.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Hằng số hóa học' }],
            relatedApis: [{ name: 'createOrganicFormula', targetId: 'createOrganicFormula', note: 'Dùng nguyên tử khối chuẩn' }],
            syntax: { signature: 'const ORGANIC_CONSTANTS: Readonly<{ atomicMasses, molarVolumeDkcL, standardBondAnglesDeg, irBands }>', parameters: [] },
            defaultTab: 'table',
            exampleCode: `import { ORGANIC_CONSTANTS } from 'fastorganicchemistry';
import { createDataTable } from 'fastorganicchemistry/serialization';
const table = createDataTable(
  'Dải hấp thụ phổ hồng ngoại IR đặc trưng',
  [
    { key: 'bond', label: 'Liên kết' },
    { key: 'group', label: 'Nhóm chức' },
    { key: 'range', label: 'Số sóng (cm⁻¹)', align: 'right' },
    { key: 'shape', label: 'Hình dạng đỉnh' },
  ],
  ORGANIC_CONSTANTS.irBands.map((b) => ({
    bond: b.bond,
    group: b.group,
    range: \`\${b.minCm}–\${b.maxCm}\`,
    shape: b.shape,
  })),
);
return { molarVolumeDkcL: ORGANIC_CONSTANTS.molarVolumeDkcL, table };`,
          },
          {
            id: 'computeDegreeOfUnsaturation',
            groupId: 'data-create',
            name: 'computeDegreeOfUnsaturation',
            title: 'computeDegreeOfUnsaturation(counts)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính độ bất bão hòa k = (2C + 2 + N - H - X) / 2 biểu thị tổng số liên kết π và vòng.',
            definition: 'Hàm thuần tính toán nhanh độ bất bão hòa cho mọi hợp chất C, H, O, N, halogen.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Tính độ bất bão hòa' }],
            relatedApis: [{ name: 'createOrganicFormula', targetId: 'createOrganicFormula', note: 'Tạo thực thể công thức' }],
            syntax: {
              signature: 'computeDegreeOfUnsaturation(counts: ElementCounts): number',
              parameters: [{ name: 'counts', type: 'ElementCounts', required: true, description: 'Số nguyên tử C, H, O, N, halogen.' }],
              returnType: 'number',
            },
            defaultTab: 'metrics',
            exampleCode: `import { computeDegreeOfUnsaturation } from 'fastorganicchemistry';
return {
  benzene_C6H6: computeDegreeOfUnsaturation({ C: 6, H: 6 }),
  styrene_C8H8: computeDegreeOfUnsaturation({ C: 8, H: 8 }),
  ethylAcetate_C4H8O2: computeDegreeOfUnsaturation({ C: 4, H: 8, O: 2 }),
  glycine_C2H5NO2: computeDegreeOfUnsaturation({ C: 2, H: 5, N: 1, O: 2 }),
};`,
          },
          {
            id: 'createOrganicFormula',
            groupId: 'data-create',
            name: 'createOrganicFormula',
            title: 'createOrganicFormula(id, counts)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo thực thể công thức phân tử bất biến, tự kiểm tra hóa trị, tính phân tử khối và k.',
            definition: 'Ném INVALID_INPUT nếu độ bất bão hòa k không nguyên hoặc âm.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory công thức phân tử' }],
            relatedApis: [{ name: 'classifyOrganicCompound', targetId: 'classifyOrganicCompound', note: 'Phân loại từ công thức' }],
            syntax: {
              signature: 'createOrganicFormula(id: string, counts: ElementCounts): OrganicFormulaEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh hợp lệ.' },
                { name: 'counts', type: 'ElementCounts', required: true, description: 'Thành phần nguyên tố.' },
              ],
              returnType: 'OrganicFormulaEntity',
            },
            defaultTab: 'metrics',
            exampleCode: `import { createOrganicFormula } from 'fastorganicchemistry';
const f = createOrganicFormula('glucose', { C: 6, H: 12, O: 6 });
return f;`,
          },
          {
            id: 'createFunctionalGroup',
            groupId: 'data-create',
            name: 'createFunctionalGroup',
            title: 'createFunctionalGroup(id, groupType, position?)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo thực thể nhóm chức kèm ký hiệu, hậu tố/tiền tố IUPAC và độ phân cực.',
            definition: 'Hỗ trợ 16 nhóm chức trọng tâm từ alkane, alkene, alcohol, phenol đến ester, amine, amino_acid.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory nhóm chức' }],
            relatedApis: [{ name: 'nameIupac', targetId: 'nameIupac', note: 'Gọi tên theo nhóm chức' }],
            syntax: {
              signature: 'createFunctionalGroup(id: string, groupType: FunctionalGroupType, position?: number): FunctionalGroupEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh nhóm chức.' },
                { name: 'groupType', type: 'FunctionalGroupType', required: true, description: 'Loại nhóm chức hữu cơ.' },
                { name: 'position', type: 'number', required: false, description: 'Chỉ số vị trí carbon (nếu có).' },
              ],
              returnType: 'FunctionalGroupEntity',
            },
            defaultTab: 'metrics',
            exampleCode: `import { createFunctionalGroup } from 'fastorganicchemistry';
const cooh = createFunctionalGroup('fgCOOH', 'carboxylic_acid', 1);
return cooh;`,
          },
          {
            id: 'createOrganicMolecule',
            groupId: 'data-create',
            name: 'createOrganicMolecule',
            title: 'createOrganicMolecule(id, spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo đồ thị phân tử 2D tùy chỉnh với tọa độ nguyên tử, liên kết đơn/đôi/ba/thơm và nhóm chức.',
            definition: 'Kiểm định trùng lặp id nguyên tử và tính toàn vẹn đầu nối liên kết trước khi đóng băng.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory phân tử 2D' }, { name: 'fastorganicchemistry/ir', purpose: 'Dựng hình SceneIR' }],
            relatedApis: [{ name: 'buildMoleculeScene', targetId: 'buildMoleculeScene', note: 'Dựng hình phân tử 2D' }],
            syntax: {
              signature: 'createOrganicMolecule(id: string, spec: CreateOrganicMoleculeSpec): OrganicMoleculeEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh phân tử.' },
                { name: 'spec', type: 'CreateOrganicMoleculeSpec', required: true, description: 'Đặc tả nguyên tử, liên kết và thông số phân tử.' },
              ],
              returnType: 'OrganicMoleculeEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createOrganicMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const mol = createOrganicMolecule('vinylChloride', {
  name: 'Vinyl chloride',
  iupacName: 'chloroethene',
  formula: 'C2H3Cl',
  condensedFormula: 'CH2=CH-Cl',
  atoms: [
    { id: 'C1', element: 'C', label: 'CH2', x: -1.2, y: 0, carbonDegree: 1, highlightGroup: 'alkene' },
    { id: 'C2', element: 'C', label: 'CH', x: 0, y: 0.7, carbonDegree: 2, highlightGroup: 'alkene' },
    { id: 'Cl1', element: 'Cl', label: 'Cl', x: 1.2, y: 0, highlightGroup: 'haloalkane' },
  ],
  bonds: [
    { id: 'b1', from: 'C1', to: 'C2', order: 2, highlight: true },
    { id: 'b2', from: 'C2', to: 'Cl1', order: 1, highlight: true },
  ],
  functionalGroups: ['alkene', 'haloalkane'],
  molarMass: 62.5,
  degreeOfUnsaturation: 1,
});
const scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });
return { molecule: mol, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'createPresetMolecule',
            groupId: 'data-create',
            name: 'createPresetMolecule',
            title: 'createPresetMolecule(id, preset)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo nhanh 14 phân tử hữu cơ mẫu chuẩn hình học 120°/180° (benzene, phenol, ethyl-acetate, glycine, glucose...).',
            definition: 'Cung cấp sẵn tọa độ 2D chuẩn xác cho minh họa bài giảng và bài tập THPT/ĐH.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Thư viện phân tử mẫu' }],
            relatedApis: [{ name: 'buildMoleculeScene', targetId: 'buildMoleculeScene', note: 'Vẽ công thức cấu tạo 2D' }],
            syntax: {
              signature: 'createPresetMolecule(id: string, preset: PresetMoleculeName): OrganicMoleculeEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh phân tử.' },
                { name: 'preset', type: 'PresetMoleculeName', required: true, description: 'Tên phân tử chuẩn (ví dụ "ethyl-acetate", "phenol", "styrene").' },
              ],
              returnType: 'OrganicMoleculeEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const styrene = createPresetMolecule('styreneMol', 'styrene');
const scene = buildMoleculeScene(styrene, { theme: 'nordic-textbook' });
return { name: styrene.name, formula: styrene.formula, k: styrene.degreeOfUnsaturation, scene, svg: renderSvg(scene) };`,
          },
        ],
      },
      {
        id: 'data-special',
        name: 'Thực thể Phổ IR/MS, Polymer & Chuỗi Phản ứng',
        description: 'Khởi tạo thực thể dữ liệu phổ nghiệm, vật liệu polymer và sơ đồ chuyển hóa.',
        items: [
          {
            id: 'createIrSpectrum',
            groupId: 'data-special',
            name: 'createIrSpectrum',
            title: 'createIrSpectrum(id, compoundName, peaks)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo thực thể phổ hồng ngoại IR bất biến từ danh sách đỉnh hấp thụ (cm⁻¹, độ truyền qua %).',
            definition: 'Dùng làm đầu vào cho analyzeIrSpectrum và dựng đồ thị phổ IR qua buildIrSpectrumScene.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory phổ IR' }],
            relatedApis: [{ name: 'analyzeIrSpectrum', targetId: 'analyzeIrSpectrum', note: 'Nhận diện nhóm chức từ phổ IR' }, { name: 'buildIrSpectrumScene', targetId: 'buildIrSpectrumScene', note: 'Vẽ phổ IR' }],
            syntax: {
              signature: 'createIrSpectrum(id: string, compoundName: string, peaks: readonly IrPeak[]): IrSpectrumEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Mã thực thể.' },
                { name: 'compoundName', type: 'string', required: true, description: 'Tên hợp chất.' },
                { name: 'peaks', type: 'readonly IrPeak[]', required: true, description: 'Danh sách đỉnh hấp thụ IR.' },
              ],
              returnType: 'IrSpectrumEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createIrSpectrum } from 'fastorganicchemistry';
import { buildIrSpectrumScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const ir = createIrSpectrum('irEthanol', 'Ethanol (C2H5OH)', [
  { wavenumber: 3340, transmittance: 18, shape: 'broad', width: 150, label: 'O-H' },
  { wavenumber: 2975, transmittance: 32, shape: 'sharp', width: 40, label: 'C-H' },
  { wavenumber: 1050, transmittance: 22, shape: 'sharp', width: 45, label: 'C-O' },
]);
const scene = buildIrSpectrumScene(ir, { theme: 'sgk-vietnam' });
return { compound: ir.compoundName, peakCount: ir.peaks.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'createMsSpectrum',
            groupId: 'data-special',
            name: 'createMsSpectrum',
            title: 'createMsSpectrum(id, compoundName, fragments)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo thực thể phổ khối lượng MS với các mảnh ion m/z và đỉnh ion phân tử [M]+.',
            definition: 'Tự động xác định molecularIonMz để nối trực tiếp với determineMolecularFormula và buildMsSpectrumScene.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory phổ MS' }],
            relatedApis: [{ name: 'analyzeMsSpectrum', targetId: 'analyzeMsSpectrum', note: 'Phân tích mảnh MS' }, { name: 'buildMsSpectrumScene', targetId: 'buildMsSpectrumScene', note: 'Vẽ biểu đồ phổ MS' }],
            syntax: {
              signature: 'createMsSpectrum(id: string, compoundName: string, fragments: readonly MsFragment[]): MsSpectrumEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Mã thực thể.' },
                { name: 'compoundName', type: 'string', required: true, description: 'Tên chất.' },
                { name: 'fragments', type: 'readonly MsFragment[]', required: true, description: 'Các mảnh m/z và cường độ tương đối.' },
              ],
              returnType: 'MsSpectrumEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createMsSpectrum } from 'fastorganicchemistry';
import { buildMsSpectrumScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const ms = createMsSpectrum('msAcetic', 'Acetic acid', [
  { mz: 15, intensity: 18, formula: 'CH3+' },
  { mz: 43, intensity: 100, formula: 'CH3CO+' },
  { mz: 45, intensity: 88, formula: 'COOH+' },
  { mz: 60, intensity: 64, formula: '[M]+', isMolecularIon: true },
]);
const scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });
return { compound: ms.compoundName, molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'createPolymer',
            groupId: 'data-special',
            name: 'createPolymer',
            title: 'createPolymer(id, spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo thực thể polymer bất biến (monomer, mắt xích, cơ chế trùng hợp/trùng ngưng, hệ số n, phân tử khối trung bình).',
            definition: 'Hỗ trợ đầy đủ 5 nhóm vật liệu: chất dẻo, tơ, cao su, keo dán và composite.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory polymer' }],
            relatedApis: [{ name: 'analyzePolymer', targetId: 'analyzePolymer', note: 'Tính hệ số polymer hóa & đồng trùng hợp' }],
            syntax: {
              signature: 'createPolymer(id: string, spec: CreatePolymerSpec): PolymerEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh polymer.' },
                { name: 'spec', type: 'CreatePolymerSpec', required: true, description: 'Thông số monomer, mắt xích, cơ chế và hệ số n.' },
              ],
              returnType: 'PolymerEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createPolymer } from 'fastorganicchemistry';
import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const nylon66 = createPolymer('nylon66', {
  name: 'Nylon-6,6',
  code: 'PA66',
  monomers: ['H2N-(CH2)6-NH2', 'HOOC-(CH2)4-COOH'],
  repeatUnitFormula: '(-NH-(CH2)6-NH-CO-(CH2)4-CO-)n',
  repeatUnitMass: 226,
  mechanism: 'condensation',
  materialClass: 'fiber',
  degreeOfPolymerization: 120,
});
const scene = buildMechanismScene(nylon66, { theme: 'sgk-vietnam' });
return { ...nylon66, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'createReactionScheme',
            groupId: 'data-special',
            name: 'createReactionScheme',
            title: 'createReactionScheme(id, title, steps)',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo chuỗi chuyển hóa hữu cơ nhiều bước để xuất sơ đồ SceneIR đa lớp kèm nhãn KaTeX.',
            definition: 'Đóng băng danh sách bước chất đầu → tác nhân → sản phẩm.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Factory sơ đồ phản ứng' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'buildMechanismScene', note: 'Dựng hình chuỗi phản ứng' }],
            syntax: {
              signature: 'createReactionScheme(id: string, title: string, steps: readonly ReactionSchemeStep[]): ReactionSchemeEntity',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh chuỗi phản ứng.' },
                { name: 'title', type: 'string', required: true, description: 'Tiêu đề sơ đồ.' },
                { name: 'steps', type: 'readonly ReactionSchemeStep[]', required: true, description: 'Danh sách các bước phản ứng.' },
              ],
              returnType: 'ReactionSchemeEntity',
            },
            defaultTab: 'svg',
            exampleCode: `import { createReactionScheme } from 'fastorganicchemistry';
import { buildMechanismScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
const scheme = createReactionScheme('starchToEster', 'Chuỗi điều chế Ethyl Acetate từ Tinh bột', [
  { id: 's1', reactant: '(C6H10O5)n', reagent: 'H2O, H+, t°', product: 'C6H12O6', reactionType: 'Thủy phân' },
  { id: 's2', reactant: 'C6H12O6', reagent: 'Enzyme', product: 'C2H5OH', reactionType: 'Lên men' },
  { id: 's3', reactant: 'C2H5OH', reagent: 'CH3COOH, H2SO4 đ', product: 'CH3COOC2H5', reactionType: 'Ester hóa' },
]);
const scene = buildMechanismScene(scheme, { theme: 'sgk-vietnam' });
return { title: scheme.title, stepCount: scheme.steps.length, scene, svg: renderSvg(scene) };`,
          },
        ],
      },
    ],
  },
  {
    id: 'pillar-3-compute',
    scope: 'public',
    name: '3. Tính toán, Giải thuật & Kiểm tra',
    description: 'Toàn bộ 8 chuyên đề tính toán Hóa học Hữu cơ (Đại cương, Hydrocarbon, Alcohol–Phenol, Carbonyl–Acid, Ester–Lipid, Carbohydrate, Nitrogen, Polymer) và các vị từ kiểm tra.',
    groups: [
      {
        id: 'compute-general',
        name: 'Đại cương Hữu cơ, Phổ IR/MS, Đồng phân & IUPAC',
        description: 'Phân loại, tinh chế, lập công thức đơn giản nhất & phân tử, giải phổ IR/MS, đếm đồng phân và danh pháp IUPAC.',
        items: [
          {
            id: 'classifyOrganicCompound',
            groupId: 'compute-general',
            name: 'classifyOrganicCompound',
            title: 'classifyOrganicCompound(entity)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân loại hợp chất hữu cơ theo nhóm chức, dãy đồng đẳng, độ bất bão hòa k và thống kê bậc carbon.',
            definition: 'Chấp nhận cả OrganicMoleculeEntity lẫn OrganicFormulaEntity.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Đại cương hữu cơ' }],
            relatedApis: [{ name: 'createPresetMolecule', targetId: 'createPresetMolecule', note: 'Khởi tạo phân tử 2D' }],
            syntax: {
              signature: 'classifyOrganicCompound(entity: OrganicMoleculeEntity | OrganicFormulaEntity): ClassificationResult',
              parameters: [{ name: 'entity', type: 'OrganicMoleculeEntity | OrganicFormulaEntity', required: true, description: 'Phân tử hoặc công thức phân tử cần phân loại.' }],
              returnType: 'ClassificationResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { classifyOrganicCompound, createPresetMolecule } from 'fastorganicchemistry';
const mol = createPresetMolecule('tol1', 'toluene');
return classifyOrganicCompound(mol);`,
          },
          {
            id: 'selectPurificationMethod',
            groupId: 'compute-general',
            name: 'selectPurificationMethod',
            title: 'selectPurificationMethod(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Lựa chọn phương pháp tách biệt & tinh chế (chưng cất, chiết, kết tinh, sắc ký cột) kèm lập luận.',
            definition: 'Xét trạng thái rắn/lỏng, tính trộn lẫn, hiệu nhiệt độ sôi Δt_s, độ phân cực và độ bền nhiệt.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Tách biệt & tinh chế' }],
            relatedApis: [{ name: 'classifyOrganicCompound', targetId: 'classifyOrganicCompound', note: 'Phân loại chất hữu cơ' }],
            syntax: {
              signature: 'selectPurificationMethod(input: PurificationInput): PurificationRecommendation',
              parameters: [{ name: 'input', type: 'PurificationInput', required: true, description: 'Danh sách cấu tử và điều kiện hỗn hợp.' }],
              returnType: 'PurificationRecommendation',
            },
            defaultTab: 'metrics',
            exampleCode: `import { selectPurificationMethod } from 'fastorganicchemistry';
return selectPurificationMethod({
  components: [
    { name: 'Ethanol', state: 'liquid', boilingPointC: 78.3 },
    { name: 'Nước', state: 'liquid', boilingPointC: 100.0 },
  ],
  miscible: true,
});`,
          },
          {
            id: 'determineEmpiricalFormula',
            groupId: 'compute-general',
            name: 'determineEmpiricalFormula',
            title: 'determineEmpiricalFormula(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Thiết lập công thức đơn giản nhất từ phần trăm nguyên tố (% C, H, O, N) hoặc số liệu đốt cháy.',
            definition: 'Trả về công thức thực nghiệm, tỉ lệ hữu tỷ BigRat chính xác và phân tử khối đơn giản nhất.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Lập công thức hữu cơ' }],
            relatedApis: [{ name: 'determineMolecularFormula', targetId: 'determineMolecularFormula', note: 'Tìm công thức phân tử từ MS' }],
            syntax: {
              signature: 'determineEmpiricalFormula(input: ElementalAnalysisInput): EmpiricalFormulaResult',
              parameters: [{ name: 'input', type: 'ElementalAnalysisInput', required: true, description: 'Dữ liệu phần trăm khối lượng hoặc sản phẩm đốt cháy.' }],
              returnType: 'EmpiricalFormulaResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { determineEmpiricalFormula } from 'fastorganicchemistry';
return determineEmpiricalFormula({
  mode: 'combustion',
  sampleMassG: 3.0,
  massCO2G: 4.4,
  massH2OG: 1.8,
});`,
          },
          {
            id: 'determineMolecularFormula',
            groupId: 'compute-general',
            name: 'determineMolecularFormula',
            title: 'determineMolecularFormula(empirical, molarMassOrMs)',
            kind: 'function',
            subpath: '.',
            summary: 'Kết hợp công thức đơn giản nhất với mảnh ion phân tử [M]+ của phổ MS (hoặc M) để tìm công thức phân tử.',
            definition: 'Xác định hệ số nguyên n, công thức phân tử chính xác và độ bất bão hòa k.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Lập công thức phân tử' }],
            relatedApis: [{ name: 'determineEmpiricalFormula', targetId: 'determineEmpiricalFormula', note: 'Bước lập công thức đơn giản nhất' }],
            syntax: {
              signature: 'determineMolecularFormula(empirical: EmpiricalFormulaResult, molarMassOrMs: number | MsSpectrumEntity): MolecularFormulaResult',
              parameters: [
                { name: 'empirical', type: 'EmpiricalFormulaResult', required: true, description: 'Kết quả công thức đơn giản nhất.' },
                { name: 'molarMassOrMs', type: 'number | MsSpectrumEntity', required: true, description: 'Phân tử khối M hoặc thực thể phổ MS.' },
              ],
              returnType: 'MolecularFormulaResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { createMsSpectrum, determineEmpiricalFormula, determineMolecularFormula } from 'fastorganicchemistry';
const emp = determineEmpiricalFormula({ mode: 'percent', percentC: 40, percentH: 6.67, percentO: 53.33 });
const ms = createMsSpectrum('msAc', 'Acetic acid', [{ mz: 43, intensity: 100 }, { mz: 60, intensity: 65, isMolecularIon: true }]);
return determineMolecularFormula(emp, ms);`,
          },
          {
            id: 'analyzeIrSpectrum',
            groupId: 'compute-general',
            name: 'analyzeIrSpectrum',
            title: 'analyzeIrSpectrum(spectrum)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích phổ hồng ngoại IR nhận diện nhóm chức đặc trưng (-OH, C=O, -COOH, -NH2, C=C, C≡C).',
            definition: 'Đối chiếu số sóng (cm⁻¹) và hình dạng đỉnh (tù rộng vs nhọn mạnh) để gán nhóm chức chính xác.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Phân tích phổ IR' }],
            relatedApis: [{ name: 'buildIrSpectrumScene', targetId: 'buildIrSpectrumScene', note: 'Vẽ đồ thị phổ IR' }],
            syntax: {
              signature: 'analyzeIrSpectrum(spectrum: IrSpectrumEntity): IrAnalysisResult',
              parameters: [{ name: 'spectrum', type: 'IrSpectrumEntity', required: true, description: 'Thực thể phổ IR.' }],
              returnType: 'IrAnalysisResult',
            },
            defaultTab: 'table',
            exampleCode: `import { analyzeIrSpectrum, createIrSpectrum } from 'fastorganicchemistry';
import { createDataTable } from 'fastorganicchemistry/serialization';
const ir = createIrSpectrum('irAcetic', 'Acetic acid', [
  { wavenumber: 3020, transmittance: 24, shape: 'broad', label: 'O-H (acid)' },
  { wavenumber: 1712, transmittance: 12, shape: 'sharp', label: 'C=O' },
  { wavenumber: 1285, transmittance: 28, shape: 'sharp', label: 'C-O' },
]);
const res = analyzeIrSpectrum(ir);
const table = createDataTable(
  'Kết quả nhận diện dải phổ IR',
  [
    { key: 'wavenumber', label: 'Số sóng (cm⁻¹)', align: 'right' },
    { key: 'bond', label: 'Liên kết' },
    { key: 'description', label: 'Nhận định' },
  ],
  res.matches.map((m) => ({ wavenumber: m.wavenumber, bond: m.bond, description: m.description })),
);
return { summary: res.summary, detectedGroups: res.detectedGroups.join(', '), table };`,
          },
          {
            id: 'analyzeMsSpectrum',
            groupId: 'compute-general',
            name: 'analyzeMsSpectrum',
            title: 'analyzeMsSpectrum(spectrum)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích phổ khối lượng MS: đỉnh ion phân tử [M]+, đỉnh cơ sở (base peak), quy tắc nitrogen và mảnh mất trung hòa.',
            definition: 'Nhận diện các mảnh mất phổ biến (-15 CH3, -17 OH, -18 H2O, -29 CHO, -45 COOH).',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Phân tích phổ MS' }],
            relatedApis: [{ name: 'buildMsSpectrumScene', targetId: 'buildMsSpectrumScene', note: 'Dựng hình phổ MS' }],
            syntax: {
              signature: 'analyzeMsSpectrum(spectrum: MsSpectrumEntity): MsAnalysisResult',
              parameters: [{ name: 'spectrum', type: 'MsSpectrumEntity', required: true, description: 'Thực thể phổ MS.' }],
              returnType: 'MsAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeMsSpectrum, createMsSpectrum } from 'fastorganicchemistry';
const ms = createMsSpectrum('msEtOH', 'Ethanol', [
  { mz: 15, intensity: 10 },
  { mz: 29, intensity: 28 },
  { mz: 31, intensity: 100, formula: 'CH2=OH+' },
  { mz: 45, intensity: 36 },
  { mz: 46, intensity: 22, isMolecularIon: true },
]);
return analyzeMsSpectrum(ms);`,
          },
          {
            id: 'enumerateIsomers',
            groupId: 'compute-general',
            name: 'enumerateIsomers',
            title: 'enumerateIsomers(formula, options?)',
            kind: 'function',
            subpath: '.',
            summary: 'Sinh và đếm đồng phân cấu tạo (mạch C, vị trí, nhóm chức) và đồng phân hình học cis–trans kèm tên IUPAC.',
            definition: 'Hỗ trợ lọc theo nhóm chức cụ thể (ví dụ chỉ lấy ester của C4H8O2 hoặc chỉ alcohol của C4H10O).',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Sinh đồng phân hữu cơ' }],
            relatedApis: [{ name: 'hasCisTransIsomerism', targetId: 'hasCisTransIsomerism', note: 'Kiểm tra điều kiện cis–trans' }],
            syntax: {
              signature: 'enumerateIsomers(formula: string | OrganicFormulaEntity, options?: { filterGroup?: FunctionalGroupType }): IsomerEnumerationResult',
              parameters: [
                { name: 'formula', type: 'string | OrganicFormulaEntity', required: true, description: 'Công thức phân tử (C4H10, C5H12, C4H8, C4H10O, C4H8O2, C3H9N...).' },
                { name: 'options', type: '{ filterGroup?: FunctionalGroupType }', required: false, description: 'Lọc theo một loại nhóm chức cụ thể.' },
              ],
              returnType: 'IsomerEnumerationResult',
            },
            defaultTab: 'table',
            exampleCode: `import { enumerateIsomers } from 'fastorganicchemistry';
import { createDataTable } from 'fastorganicchemistry/serialization';
const res = enumerateIsomers('C4H8O2');
const table = createDataTable(
  'Đồng phân cấu tạo của C4H8O2 (Acid & Ester)',
  [
    { key: 'iupacName', label: 'Danh pháp IUPAC' },
    { key: 'condensedFormula', label: 'Công thức cấu tạo' },
    { key: 'functionalGroup', label: 'Nhóm chức' },
  ],
  res.isomers.map((i) => ({ iupacName: i.iupacName, condensedFormula: i.condensedFormula, functionalGroup: i.functionalGroup })),
);
return { formula: res.formula, totalStructuralIsomers: res.totalStructuralIsomers, table };`,
          },
          {
            id: 'nameIupac',
            groupId: 'compute-general',
            name: 'nameIupac',
            title: 'nameIupac(spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Gọi tên hợp chất hữu cơ theo danh pháp IUPAC chuẩn (mạch chính, chỉ số nhánh, bội số di/tri, lập thể cis/trans).',
            definition: 'Sắp xếp nhánh theo thứ tự chữ cái và áp dụng quy tắc đánh số ưu tiên theo nhóm chức chính.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Danh pháp IUPAC' }],
            relatedApis: [{ name: 'enumerateIsomers', targetId: 'enumerateIsomers', note: 'Liệt kê đồng phân kèm tên IUPAC' }],
            syntax: {
              signature: 'nameIupac(spec: IupacNameSpec): IupacNameResult',
              parameters: [{ name: 'spec', type: 'IupacNameSpec', required: true, description: 'Đặc tả mạch chính, nhánh thế, vị trí nhóm chức và lập thể.' }],
              returnType: 'IupacNameResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { nameIupac } from 'fastorganicchemistry';
return nameIupac({
  classType: 'alkene',
  mainChainCarbons: 5,
  principalLocant: 2,
  stereo: 'trans',
  substituents: [{ locant: 4, group: 'methyl' }],
});`,
          },
        ],
      },
      {
        id: 'compute-hydrocarbons',
        name: 'Hydrocarbon (Alkane, Alkene, Alkyne, Arene)',
        description: 'Thế gốc tự do alkane, cracking & chỉ số octane, cộng Markovnikov và định hướng thế vòng thơm arene.',
        items: [
          {
            id: 'analyzeAlkaneHalogenation',
            groupId: 'compute-hydrocarbons',
            name: 'analyzeAlkaneHalogenation',
            title: 'analyzeAlkaneHalogenation(alkaneName, halogen?)',
            kind: 'function',
            subpath: '.',
            summary: 'Đếm số dẫn xuất monohalogen dựa vào tính đối xứng phân tử và tính tỉ lệ % sản phẩm chính theo độ chọn lọc 1°:2°:3°.',
            definition: 'Áp dụng tỉ lệ hoạt tính gốc tự do (Cl2: 1 : 3.8 : 5.0; Br2: 1 : 82 : 1600).',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Alkane' }],
            relatedApis: [{ name: 'computeCrackingAndOctane', targetId: 'computeCrackingAndOctane', note: 'Cracking & chỉ số octane' }],
            syntax: {
              signature: 'analyzeAlkaneHalogenation(alkaneName: SupportedAlkaneName, halogen?: "Cl2" | "Br2"): AlkaneHalogenationResult',
              parameters: [
                { name: 'alkaneName', type: 'SupportedAlkaneName', required: true, description: 'Tên alkane (propane, butane, isobutane, isopentane, neopentane...).' },
                { name: 'halogen', type: '"Cl2" | "Br2"', required: false, description: 'Tác nhân halogen hóa (mặc định Cl2).' },
              ],
              returnType: 'AlkaneHalogenationResult',
            },
            defaultTab: 'table',
            exampleCode: `import { analyzeAlkaneHalogenation } from 'fastorganicchemistry';
import { createDataTable } from 'fastorganicchemistry/serialization';
const res = analyzeAlkaneHalogenation('isopentane', 'Cl2');
const table = createDataTable(
  'Phân bố sản phẩm monoclo hóa isopentane',
  [
    { key: 'carbonLabel', label: 'Vị trí Carbon' },
    { key: 'productName', label: 'Sản phẩm' },
    { key: 'percentage', label: 'Tỉ lệ (%)', align: 'right' },
  ],
  res.positions.map((p) => ({ carbonLabel: p.carbonLabel, productName: p.productName, percentage: p.percentage })),
);
return { distinctMonoProducts: res.distinctMonoProducts, majorProduct: res.majorProduct, table };`,
          },
          {
            id: 'computeCrackingAndOctane',
            groupId: 'compute-hydrocarbons',
            name: 'computeCrackingAndOctane',
            title: 'computeCrackingAndOctane(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Sinh các phương trình cracking alkane mạch dài và tính chỉ số octane (RON) cho hỗn hợp nhiên liệu.',
            definition: 'Tính RON theo chuẩn isooctane = 100 và n-heptane = 0 kèm xếp loại chống kích nổ.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Cracking & Reforming' }],
            relatedApis: [{ name: 'analyzeAlkaneHalogenation', targetId: 'analyzeAlkaneHalogenation', note: 'Thế halogen alkane' }],
            syntax: {
              signature: 'computeCrackingAndOctane(input: CrackingOctaneInput): CrackingOctaneResult',
              parameters: [{ name: 'input', type: 'CrackingOctaneInput', required: true, description: 'Số C của alkane cần cracking và/hoặc phối trộn nhiên liệu.' }],
              returnType: 'CrackingOctaneResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { computeCrackingAndOctane } from 'fastorganicchemistry';
return computeCrackingAndOctane({
  alkaneCarbons: 5,
  blend: [
    { name: 'Isooctane', volumeFraction: 0.92, octaneRating: 100 },
    { name: 'n-Heptane', volumeFraction: 0.08, octaneRating: 0 },
  ],
});`,
          },
          {
            id: 'predictMarkovnikovAddition',
            groupId: 'compute-hydrocarbons',
            name: 'predictMarkovnikovAddition',
            title: 'predictMarkovnikovAddition(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Dự đoán sản phẩm chính/phụ của alkene & alkyne với H2, X2, HX, H2O (Markovnikov), KMnO4 và AgNO3/NH3.',
            definition: 'Phân biệt rõ phản ứng cộng đối xứng, cộng bất đối xứng Markovnikov và thế kim loại của alk-1-yne.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Alkene & Alkyne' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'buildMechanismScene', note: 'Sơ đồ cơ chế Markovnikov' }],
            syntax: {
              signature: 'predictMarkovnikovAddition(input: MarkovnikovInput): MarkovnikovResult',
              parameters: [{ name: 'input', type: 'MarkovnikovInput', required: true, description: 'Cơ chất alkene/alkyne, số H ở 2 carbon liên kết bội và tác nhân.' }],
              returnType: 'MarkovnikovResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { predictMarkovnikovAddition } from 'fastorganicchemistry';
return predictMarkovnikovAddition({
  substrate: 'CH2=CH-CH3',
  substrateType: 'alkene',
  leftSubstituentsH: 2,
  rightSubstituentsH: 1,
  reagent: 'HBr',
});`,
          },
          {
            id: 'predictAreneSubstitution',
            groupId: 'compute-hydrocarbons',
            name: 'predictAreneSubstitution',
            title: 'predictAreneSubstitution(substituent, electrophile?)',
            kind: 'function',
            subpath: '.',
            summary: 'Xác định quy tắc thế vòng thơm (định hướng ortho/para vs meta), tốc độ phản ứng và oxi hóa nhánh alkyl.',
            definition: 'Áp dụng cho benzene, toluene, ethylbenzene, phenol, aniline, chlorobenzene, nitrobenzene, benzoic acid.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Arene (Hydrocarbon thơm)' }],
            relatedApis: [{ name: 'createPresetMolecule', targetId: 'createPresetMolecule', note: 'Phân tử toluene/benzene' }],
            syntax: {
              signature: 'predictAreneSubstitution(substituent, electrophile?): AreneSubstitutionResult',
              parameters: [
                { name: 'substituent', type: '"-H" | "-CH3" | "-OH" | "-NH2" | "-Cl" | "-NO2" | ...', required: true, description: 'Nhóm thế đang gắn trên vòng benzene.' },
                { name: 'electrophile', type: '"Br2/FeBr3" | "HNO3/H2SO4" | "H2SO4"', required: false, description: 'Tác nhân thế electrophile.' },
              ],
              returnType: 'AreneSubstitutionResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { predictAreneSubstitution } from 'fastorganicchemistry';
return predictAreneSubstitution('-CH3', 'HNO3/H2SO4');`,
          },
        ],
      },
      {
        id: 'compute-oxygenated-carbonyl',
        name: 'Dẫn xuất Halogen, Alcohol, Phenol, Carbonyl & Carboxylic Acid',
        description: 'Quy tắc Zaitsev, bậc & tính chất alcohol, ảnh hưởng qua lại ở phenol, phản ứng đặc trưng aldehyde/ketone và ester hóa Fischer.',
        items: [
          {
            id: 'predictZaitsevElimination',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'predictZaitsevElimination',
            title: 'predictZaitsevElimination(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Dự đoán thủy phân dẫn xuất halogen trong kiềm nước hoặc tách HX tạo alkene chính theo quy tắc Zaitsev.',
            definition: 'So sánh số nguyên tử H trên các carbon β liền kề để xác định sản phẩm chính bền nhất.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Dẫn xuất halogen' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'buildMechanismScene', note: 'Sơ đồ cơ chế Zaitsev' }],
            syntax: {
              signature: 'predictZaitsevElimination(input: ZaitsevInput): ZaitsevResult',
              parameters: [{ name: 'input', type: 'ZaitsevInput', required: true, description: 'Dẫn xuất halogen, môi trường NaOH/H2O hoặc KOH/EtOH.' }],
              returnType: 'ZaitsevResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { predictZaitsevElimination } from 'fastorganicchemistry';
return predictZaitsevElimination({
  haloalkaneName: '2-bromobutane',
  halogen: 'Br',
  betaCarbonLeftH: 3,
  betaCarbonRightH: 2,
  medium: 'alcoholic-KOH',
  majorAlkeneName: 'but-2-ene',
  minorAlkeneName: 'but-1-ene',
});`,
          },
          {
            id: 'analyzeAlcoholProperties',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'analyzeAlcoholProperties',
            title: 'analyzeAlcoholProperties(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích bậc alcohol, nhiệt độ sôi (liên kết H), mol H2 với Na, oxi hóa CuO, tách nước 140°C/170°C và phức Cu(OH)2.',
            definition: 'Tự động nhận diện polyalcohol có nhóm -OH kề nhau (ethylene glycol, glycerol) hòa tan Cu(OH)2 tạo phức xanh lam.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Alcohol' }],
            relatedApis: [{ name: 'dissolvesCuOH2', targetId: 'dissolvesCuOH2', note: 'Vị từ hòa tan Cu(OH)2' }],
            syntax: {
              signature: 'analyzeAlcoholProperties(input: AlcoholAnalysisInput): AlcoholAnalysisResult',
              parameters: [{ name: 'input', type: 'AlcoholAnalysisInput', required: true, description: 'Thông số alcohol (số C, số -OH, bậc, số mol).' }],
              returnType: 'AlcoholAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeAlcoholProperties } from 'fastorganicchemistry';
return analyzeAlcoholProperties({
  name: 'Glycerol',
  formula: 'C3H5(OH)3',
  carbonCount: 3,
  ohCount: 3,
  vicinalOh: true,
  degree: 1,
  moles: 0.2,
});`,
          },
          {
            id: 'analyzePhenolReactivity',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'analyzePhenolReactivity',
            title: 'analyzePhenolReactivity()',
            kind: 'function',
            subpath: '.',
            summary: 'Tổng hợp tính acid yếu của phenol, trật tự so sánh pKa và phản ứng với Na, NaOH, Br2, HNO3.',
            definition: 'Giải thích ảnh hưởng qua lại giữa vòng benzene và nhóm -OH.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Phenol' }],
            relatedApis: [{ name: 'createPresetMolecule', targetId: 'createPresetMolecule', note: 'Cấu trúc 2D phenol' }],
            syntax: { signature: 'analyzePhenolReactivity(): PhenolReactivityResult', parameters: [], returnType: 'PhenolReactivityResult' },
            defaultTab: 'metrics',
            exampleCode: `import { analyzePhenolReactivity } from 'fastorganicchemistry';
return analyzePhenolReactivity();`,
          },
          {
            id: 'analyzeCarbonylTests',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'analyzeCarbonylTests',
            title: 'analyzeCarbonylTests(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích phản ứng khử NaBH4/LiAlH4, tráng bạc Tollens (gồm HCHO → 4Ag), Cu(OH)2/OH⁻ đun nóng, iodoform và cộng HCN.',
            definition: 'Tính chính xác số mol Ag sinh ra theo bản chất nhóm chức carbonyl.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Aldehyde & Ketone' }],
            relatedApis: [{ name: 'givesTollensTest', targetId: 'givesTollensTest', note: 'Vị từ tráng bạc' }, { name: 'givesIodoformTest', targetId: 'givesIodoformTest', note: 'Vị từ phản ứng iodoform' }],
            syntax: {
              signature: 'analyzeCarbonylTests(input: CarbonylTestInput): CarbonylTestResult',
              parameters: [{ name: 'input', type: 'CarbonylTestInput', required: true, description: 'Thông tin aldehyde/ketone và số mol.' }],
              returnType: 'CarbonylTestResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeCarbonylTests } from 'fastorganicchemistry';
return analyzeCarbonylTests({
  name: 'Ethanal (CH3CHO)',
  groupType: 'aldehyde',
  hasMethylCarbonylOrCarbinol: true,
  moles: 0.15,
});`,
          },
          {
            id: 'compareAcidStrength',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'compareAcidStrength',
            title: 'compareAcidStrength(acids)',
            kind: 'function',
            subpath: '.',
            summary: 'Xếp hạng lực acid theo pKa và Ka dựa trên hiệu ứng cảm ứng (-I tăng lực acid, +I giảm lực acid).',
            definition: 'Trả về bảng xếp hạng từ mạnh nhất đến yếu nhất kèm hằng số phân li Ka.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Carboxylic acid' }],
            relatedApis: [{ name: 'computeFischerEsterification', targetId: 'computeFischerEsterification', note: 'Ester hóa Fischer' }],
            syntax: {
              signature: 'compareAcidStrength(acids: readonly AcidStrengthItem[]): AcidStrengthComparisonResult',
              parameters: [{ name: 'acids', type: 'readonly AcidStrengthItem[]', required: true, description: 'Danh sách ít nhất 2 acid kèm giá trị pKa.' }],
              returnType: 'AcidStrengthComparisonResult',
            },
            defaultTab: 'table',
            exampleCode: `import { compareAcidStrength } from 'fastorganicchemistry';
import { createDataTable } from 'fastorganicchemistry/serialization';
const res = compareAcidStrength([
  { name: 'Acetic acid', formula: 'CH3COOH', pKa: 4.76, inductiveNote: 'Nhóm CH3 (+I) giảm tính acid' },
  { name: 'Formic acid', formula: 'HCOOH', pKa: 3.75, inductiveNote: 'Chuẩn tham chiếu' },
  { name: 'Chloroacetic acid', formula: 'ClCH2COOH', pKa: 2.86, inductiveNote: 'Nguyên tử Cl (-I) hút e mạnh' },
  { name: 'Trifluoroacetic acid', formula: 'CF3COOH', pKa: 0.23, inductiveNote: '3 nguyên tử F (-I rất mạnh)' },
]);
const table = createDataTable(
  'Xếp hạng lực Carboxylic Acid theo pKa',
  [
    { key: 'rank', label: 'Hạng', align: 'center' },
    { key: 'name', label: 'Tên acid' },
    { key: 'formula', label: 'Công thức' },
    { key: 'pKa', label: 'pKa', align: 'right' },
    { key: 'Ka', label: 'Ka', align: 'right' },
  ],
  res.rankedStrongestToWeakest,
);
return { strongest: res.strongest, weakest: res.weakest, table };`,
          },
          {
            id: 'computeFischerEsterification',
            groupId: 'compute-oxygenated-carbonyl',
            name: 'computeFischerEsterification',
            title: 'computeFischerEsterification(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Giải phương trình cân bằng ester hóa Fischer (Kc), tính hiệu suất cực đại, số mol các chất cân bằng và biện pháp chuyển dịch.',
            definition: 'Giải nghiệm bậc hai chính xác từ Kc = x² / ((a - x)(b - x)).',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Ester hóa Fischer' }],
            relatedApis: [{ name: 'computeEsterHydrolysis', targetId: 'computeEsterHydrolysis', note: 'Thủy phân & xà phòng hóa ester' }],
            syntax: {
              signature: 'computeFischerEsterification(input: FischerEsterificationInput): FischerEsterificationResult',
              parameters: [{ name: 'input', type: 'FischerEsterificationInput', required: true, description: 'Số mol acid, alcohol, Kc và số mol ester thực tế (nếu có).' }],
              returnType: 'FischerEsterificationResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { computeFischerEsterification } from 'fastorganicchemistry';
return computeFischerEsterification({
  acidName: 'CH3COOH',
  alcoholName: 'C2H5OH',
  acidMoles: 1.0,
  alcoholMoles: 1.5,
  kc: 4.0,
});`,
          },
        ],
      },
      {
        id: 'compute-ester-carb',
        name: 'Ester – Lipid, Xà phòng & Carbohydrate',
        description: 'Xà phòng hóa ester (gồm ester phenol), chỉ số chất béo, nhũ hóa micelle và chuyên đề carbohydrate.',
        items: [
          {
            id: 'computeEsterHydrolysis',
            groupId: 'compute-ester-carb',
            name: 'computeEsterHydrolysis',
            title: 'computeEsterHydrolysis(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính toán thủy phân ester trong acid (thuận nghịch) và xà phòng hóa trong kiềm (bảo toàn khối lượng, ester phenol tỉ lệ 1:2).',
            definition: 'Hỗ trợ monoester, diester, triester chất béo và phenyl-ester.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Ester & Xà phòng hóa' }],
            relatedApis: [{ name: 'analyzeLipidIndices', targetId: 'analyzeLipidIndices', note: 'Chỉ số chất béo' }],
            syntax: {
              signature: 'computeEsterHydrolysis(input: EsterHydrolysisInput): EsterHydrolysisResult',
              parameters: [{ name: 'input', type: 'EsterHydrolysisInput', required: true, description: 'Loại ester, phân tử khối, số mol và môi trường thủy phân.' }],
              returnType: 'EsterHydrolysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { computeEsterHydrolysis } from 'fastorganicchemistry';
return computeEsterHydrolysis({
  esterName: 'Phenyl acetate',
  esterFormula: 'CH3COOC6H5',
  esterMolarMass: 136,
  esterMoles: 0.1,
  esterType: 'phenyl-ester',
  medium: 'alkali',
  alkali: 'NaOH',
});`,
          },
          {
            id: 'analyzeLipidIndices',
            groupId: 'compute-ester-carb',
            name: 'analyzeLipidIndices',
            title: 'analyzeLipidIndices(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính chỉ số acid, chỉ số ester, chỉ số xà phòng hóa, chỉ số iodine và lượng H2 hydrogen hóa chất béo lỏng thành rắn.',
            definition: 'Chuẩn hóa theo công thức định lượng triacylglycerol (mg KOH/g và g I2/100g).',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Lipid / Chất béo' }],
            relatedApis: [{ name: 'analyzeSurfactantMicelle', targetId: 'analyzeSurfactantMicelle', note: 'Cơ chế giặt rửa xà phòng' }],
            syntax: {
              signature: 'analyzeLipidIndices(input: LipidIndicesInput): LipidIndicesResult',
              parameters: [{ name: 'input', type: 'LipidIndicesInput', required: true, description: 'M chất béo, số liên kết C=C, chỉ số acid tự do và khối lượng mẫu.' }],
              returnType: 'LipidIndicesResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeLipidIndices } from 'fastorganicchemistry';
return analyzeLipidIndices({
  name: 'Triolein (C17H33COO)3C3H5',
  molarMass: 884,
  doubleBondsPerMolecule: 3,
  freeFattyAcidMgKohPerG: 2.5,
  sampleMassG: 176.8,
});`,
          },
          {
            id: 'analyzeSurfactantMicelle',
            groupId: 'compute-ester-carb',
            name: 'analyzeSurfactantMicelle',
            title: 'analyzeSurfactantMicelle(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích cấu tạo đầu ưa nước – đuôi kỵ nước, khả năng dùng trong nước cứng và cơ chế nhũ hóa micelle.',
            definition: 'So sánh rõ xà phòng muối carboxylate với chất giặt rửa tổng hợp sulfonate.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Xà phòng & Chất giặt rửa' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'buildMechanismScene', note: 'Vẽ mô hình hạt Micelle' }],
            syntax: {
              signature: 'analyzeSurfactantMicelle(input: SurfactantInput): SurfactantAnalysisResult',
              parameters: [{ name: 'input', type: 'SurfactantInput', required: true, description: 'Thông số phân tử xà phòng hoặc chất giặt rửa.' }],
              returnType: 'SurfactantAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeSurfactantMicelle } from 'fastorganicchemistry';
return analyzeSurfactantMicelle({
  name: 'Sodium lauryl sulfate',
  formula: 'C12H25OSO3Na',
  kind: 'synthetic-detergent',
  tailCarbons: 12,
  headGroup: '-OSO3⁻Na⁺',
});`,
          },
          {
            id: 'analyzeCarbohydrate',
            groupId: 'compute-ester-carb',
            name: 'analyzeCarbohydrate',
            title: 'analyzeCarbohydrate(type, yieldOptions?)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích toàn diện glucose, fructose, saccharose, maltose, tinh bột, cellulose kèm tính hiệu suất lên men, thủy phân, nitro hóa.',
            definition: 'Bao gồm dạng mạch hở/vòng α/β, liên kết glycoside, phân biệt glucose–fructose bằng Br2, màu I2 và nước Schweizer.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Carbohydrate' }],
            relatedApis: [{ name: 'createPresetMolecule', targetId: 'createPresetMolecule', note: 'Cấu tạo glucose mạch hở' }],
            syntax: {
              signature: 'analyzeCarbohydrate(type: CarbohydrateType, yieldOptions?: CarbohydrateYieldOptions): CarbohydrateAnalysisResult',
              parameters: [
                { name: 'type', type: '"glucose" | "fructose" | "saccharose" | "maltose" | "starch" | "cellulose"', required: true, description: 'Tên carbohydrate.' },
                { name: 'yieldOptions', type: 'CarbohydrateYieldOptions', required: false, description: 'Tính bài toán hiệu suất lên men, thủy phân, thuốc súng không khói, tráng bạc.' },
              ],
              returnType: 'CarbohydrateAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeCarbohydrate } from 'fastorganicchemistry';
return analyzeCarbohydrate('cellulose', {
  reaction: 'cellulose-trinitrate',
  inputMassG: 16.2,
  efficiencyPercent: 90,
});`,
          },
        ],
      },
      {
        id: 'compute-nitrogen-polymer',
        name: 'Hợp chất Nitrogen & Polymer',
        description: 'Bậc & tính base amine, điểm đẳng điện pI amino acid, thủy phân peptide & phản ứng màu biuret, hệ số polymer hóa n.',
        items: [
          {
            id: 'analyzeAmine',
            groupId: 'compute-nitrogen-polymer',
            name: 'analyzeAmine',
            title: 'analyzeAmine(amineName)',
            kind: 'function',
            subpath: '.',
            summary: 'Xác định bậc amine, pKb, so sánh tính base với NH3, đổi màu quỳ tím, phản ứng HNO2 và nước Br2 (aniline).',
            definition: 'Cung cấp dữ liệu chuẩn cho các amine béo bậc I/II/III và amine thơm aniline.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Amine' }],
            relatedApis: [{ name: 'computeAminoAcidIsoelectric', targetId: 'computeAminoAcidIsoelectric', note: 'Amino acid & pI' }],
            syntax: {
              signature: 'analyzeAmine(amineName: CommonAmineName): AmineAnalysisResult',
              parameters: [{ name: 'amineName', type: 'CommonAmineName', required: true, description: 'methylamine, dimethylamine, trimethylamine, ethylamine, aniline.' }],
              returnType: 'AmineAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzeAmine } from 'fastorganicchemistry';
return analyzeAmine('aniline');`,
          },
          {
            id: 'computeAminoAcidIsoelectric',
            groupId: 'compute-nitrogen-polymer',
            name: 'computeAminoAcidIsoelectric',
            title: 'computeAminoAcidIsoelectric(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính điểm đẳng điện pI của amino acid (trung tính, acid như Glu, base như Lys) và dạng ion chiếm ưu thế ở pH khảo sát.',
            definition: 'Xác định dạng cation (+), ion lưỡng cực zwitterion (0) hoặc anion (-) theo tương quan pH và pI.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Amino acid' }],
            relatedApis: [{ name: 'analyzePeptideHydrolysis', targetId: 'analyzePeptideHydrolysis', note: 'Thủy phân peptide' }],
            syntax: {
              signature: 'computeAminoAcidIsoelectric(input: AminoAcidIsoelectricInput): AminoAcidIsoelectricResult',
              parameters: [{ name: 'input', type: 'AminoAcidIsoelectricInput', required: true, description: 'Thông số pKa1, pKa2, pKa nhánh (nếu có) và pH cần kiểm tra.' }],
              returnType: 'AminoAcidIsoelectricResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { computeAminoAcidIsoelectric } from 'fastorganicchemistry';
return computeAminoAcidIsoelectric({
  name: 'Glutamic acid',
  code: 'Glu',
  pKa1: 2.19,
  pKa2: 9.67,
  pKaSideChain: 4.25,
  sideChainType: 'acidic',
  testPh: 7.0,
});`,
          },
          {
            id: 'analyzePeptideHydrolysis',
            groupId: 'compute-nitrogen-polymer',
            name: 'analyzePeptideHydrolysis',
            title: 'analyzePeptideHydrolysis(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Đếm số liên kết peptide, kiểm tra phản ứng màu biuret, tính thủy phân hoàn toàn (H2O/HCl/NaOH) và liệt kê mảnh thủy phân không hoàn toàn.',
            definition: 'Tự động cộng thêm hệ số HCl cho Lys và NaOH cho Glu khi tính bảo toàn khối lượng.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Peptide & Protein' }],
            relatedApis: [{ name: 'givesBiuretReaction', targetId: 'givesBiuretReaction', note: 'Vị từ phản ứng màu biuret' }],
            syntax: {
              signature: 'analyzePeptideHydrolysis(input: PeptideHydrolysisInput): PeptideHydrolysisResult',
              parameters: [{ name: 'input', type: 'PeptideHydrolysisInput', required: true, description: 'Chuỗi gốc α-amino acid (ví dụ ["Gly","Ala","Val","Gly"]), số mol và tác nhân.' }],
              returnType: 'PeptideHydrolysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzePeptideHydrolysis } from 'fastorganicchemistry';
return analyzePeptideHydrolysis({
  sequence: ['Gly', 'Ala', 'Val', 'Glu'],
  peptideMoles: 0.1,
  reagent: 'NaOH',
  partialFragmentLength: 2,
});`,
          },
          {
            id: 'analyzePolymer',
            groupId: 'compute-nitrogen-polymer',
            name: 'analyzePolymer',
            title: 'analyzePolymer(input)',
            kind: 'function',
            subpath: '.',
            summary: 'Phân loại trùng hợp vs trùng ngưng, tính hệ số polymer hóa n, khối lượng phân tử trung bình và % khối lượng monomer trong đồng trùng hợp (Buna-S, Buna-N).',
            definition: 'Ánh xạ rõ ứng dụng thực tiễn của chất dẻo, tơ, cao su, keo dán và composite.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Polymer & Vật liệu polymer' }],
            relatedApis: [{ name: 'createPolymer', targetId: 'createPolymer', note: 'Khởi tạo thực thể polymer' }],
            syntax: {
              signature: 'analyzePolymer(input: PolymerAnalysisInput): PolymerAnalysisResult',
              parameters: [{ name: 'input', type: 'PolymerAnalysisInput', required: true, description: 'Thông số mắt xích, M trung bình hoặc n, và thông số đồng trùng hợp.' }],
              returnType: 'PolymerAnalysisResult',
            },
            defaultTab: 'metrics',
            exampleCode: `import { analyzePolymer } from 'fastorganicchemistry';
return analyzePolymer({
  name: 'Cao su Buna-S (Buta-1,3-diene / Styrene)',
  code: 'SBR',
  repeatUnitMass: 54,
  averageMolarMass: 81000,
  mechanism: 'addition',
  materialClass: 'rubber',
  copolymerMonomerBMass: 104,
  copolymerRatioAtoB: 3,
});`,
          },
        ],
      },
      {
        id: 'compute-predicates',
        name: 'Vị từ Kiểm tra Nhanh (Predicates)',
        description: 'Các hàm boolean thuần xác minh điều kiện đồng phân hình học và phản ứng nhận biết định tính.',
        items: [
          {
            id: 'hasCisTransIsomerism',
            groupId: 'compute-predicates',
            name: 'hasCisTransIsomerism',
            title: 'hasCisTransIsomerism(spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra điều kiện tồn tại đồng phân hình học cis–trans của alkene (A ≠ B và C ≠ D).',
            definition: 'Trả về true khi mỗi nguyên tử carbon mang nối đôi gắn với 2 nguyên tử/nhóm nguyên tử khác nhau.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Vị từ đồng phân lập thể' }],
            relatedApis: [{ name: 'enumerateIsomers', targetId: 'enumerateIsomers', note: 'Đếm đồng phân có cis–trans' }],
            syntax: {
              signature: 'hasCisTransIsomerism(spec: CisTransSpec): boolean',
              parameters: [{ name: 'spec', type: 'CisTransSpec', required: true, description: '4 nhóm thế gắn trên 2 carbon nối đôi C=C.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { hasCisTransIsomerism } from 'fastorganicchemistry';
return {
  but2ene: hasCisTransIsomerism({ leftGroupA: 'CH3', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),
  propene: hasCisTransIsomerism({ leftGroupA: 'H', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),
};`,
          },
          {
            id: 'givesTollensTest',
            groupId: 'compute-predicates',
            name: 'givesTollensTest',
            title: 'givesTollensTest(spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra hợp chất có phản ứng tráng bạc với [Ag(NH3)2]OH (aldehyde, HCOOH/formate, glucose, fructose).',
            definition: 'Hỗ trợ nhận diện nhanh nhóm chất tráng gương trong bài toán nhận biết định tính.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Vị từ nhận biết' }],
            relatedApis: [{ name: 'analyzeCarbonylTests', targetId: 'analyzeCarbonylTests', note: 'Tính lượng Ag sinh ra' }],
            syntax: {
              signature: 'givesTollensTest(spec): boolean',
              parameters: [{ name: 'spec', type: '{ hasAldehydeGroup?; isFormateOrFormicAcid?; isFructose? }', required: true, description: 'Đặc điểm nhóm chức.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { givesTollensTest } from 'fastorganicchemistry';
return {
  fructose: givesTollensTest({ isFructose: true }),
  methylFormate: givesTollensTest({ isFormateOrFormicAcid: true }),
  acetone: givesTollensTest({ hasAldehydeGroup: false }),
};`,
          },
          {
            id: 'givesIodoformTest',
            groupId: 'compute-predicates',
            name: 'givesIodoformTest',
            title: 'givesIodoformTest(spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra phản ứng tạo kết tủa vàng CHI3 với I2/NaOH (nhóm CH3-C=O hoặc CH3-CH(OH)-).',
            definition: 'Nhận diện methyl ketone, ethanal, ethanol và các alcohol bậc II đầu methyl.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Vị từ nhận biết' }],
            relatedApis: [{ name: 'analyzeCarbonylTests', targetId: 'analyzeCarbonylTests', note: 'Phản ứng đặc trưng carbonyl' }],
            syntax: {
              signature: 'givesIodoformTest(spec): boolean',
              parameters: [{ name: 'spec', type: '{ hasMethylKetone?; isEthanal?; isEthanol?; hasMethylSecondaryAlcohol? }', required: true, description: 'Cấu trúc nhóm chức.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { givesIodoformTest } from 'fastorganicchemistry';
return {
  acetone: givesIodoformTest({ hasMethylKetone: true }),
  ethanol: givesIodoformTest({ isEthanol: true }),
  methanol: givesIodoformTest({}),
};`,
          },
          {
            id: 'givesBiuretReaction',
            groupId: 'compute-predicates',
            name: 'givesBiuretReaction',
            title: 'givesBiuretReaction(peptideOrResidueCount)',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra phản ứng màu biuret tím đặc trưng với Cu(OH)2/OH⁻ (yêu cầu từ tripeptide trở lên, ≥ 2 liên kết peptide).',
            definition: 'Dipeptide cho âm tính, tripeptide trở lên và protein cho phức màu tím biuret.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Vị từ peptide/protein' }],
            relatedApis: [{ name: 'analyzePeptideHydrolysis', targetId: 'analyzePeptideHydrolysis', note: 'Thủy phân peptide' }],
            syntax: {
              signature: 'givesBiuretReaction(peptideOrResidueCount: readonly string[] | number): boolean',
              parameters: [{ name: 'peptideOrResidueCount', type: 'readonly string[] | number', required: true, description: 'Danh sách gốc amino acid hoặc số lượng gốc.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { givesBiuretReaction } from 'fastorganicchemistry';
return {
  dipeptide_GlyAla: givesBiuretReaction(['Gly', 'Ala']),
  tripeptide_GlyAlaVal: givesBiuretReaction(['Gly', 'Ala', 'Val']),
};`,
          },
          {
            id: 'dissolvesCuOH2',
            groupId: 'compute-predicates',
            name: 'dissolvesCuOH2',
            title: 'dissolvesCuOH2(spec)',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra khả năng hòa tan kết tủa Cu(OH)2 ở nhiệt độ thường (polyalcohol kề nhau, carboxylic acid, tripeptide+).',
            definition: 'Dùng để thiết kế bảng nhận biết hỗn hợp chất hữu cơ đa chức.',
            modules: [{ name: 'fastorganicchemistry', purpose: 'Vị từ nhận biết Cu(OH)2' }],
            relatedApis: [{ name: 'analyzeAlcoholProperties', targetId: 'analyzeAlcoholProperties', note: 'Phức đồng polyalcohol' }],
            syntax: {
              signature: 'dissolvesCuOH2(spec): boolean',
              parameters: [{ name: 'spec', type: '{ vicinalOhCount?; isCarboxylicAcid?; isProteinOrTripeptide? }', required: true, description: 'Đặc điểm cấu trúc chất thử.' }],
              returnType: 'boolean',
            },
            defaultTab: 'metrics',
            exampleCode: `import { dissolvesCuOH2 } from 'fastorganicchemistry';
return {
  ethyleneGlycol: dissolvesCuOH2({ vicinalOhCount: 2 }),
  aceticAcid: dissolvesCuOH2({ isCarboxylicAcid: true }),
  ethanol: dissolvesCuOH2({ vicinalOhCount: 1 }),
};`,
          },
        ],
      },
    ],
  },
];
