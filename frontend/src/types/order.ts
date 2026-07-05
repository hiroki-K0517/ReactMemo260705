// ===== 型定義 =====

export interface OrderHeader {
  headerId: number;
  orderNo: string;
  customerCode: string;
  customerName: string;
  orderDate: string;
  deliveryDate: string;
  salesPerson: string;
  department: string;
  status: string;
  remarks: string;
}

/**
 * 受注明細 - 入力コンポーネント20項目
 *
 * 入力種類:
 *   TextField(数値) : unitPrice, quantity
 *   TextField(文字) : productCode, productName, lotNo, serialNo, remarks
 *   TextField(日付) : shipDate, expiryDate
 *   Select(区分)    : warehouseCode, taxType, unit, colorCode, sizeCode, origin
 *   Select(ステータス): itemStatus
 *   Checkbox        : optionFlag, warrantyFlag
 *   ReadOnly計算値  : itemA (= unitPrice × quantity)
 */
export interface OrderDetail {
  detailId: number;
  headerId: number;

  // ── 計算元2項目 ──────────────────
  unitPrice: number;      // 単価          TextField(数値)
  quantity: number;       // 数量          TextField(数値)
  // itemA = unitPrice × quantity (フロント計算)

  // ── テキスト項目 ─────────────────
  productCode: string;    // 商品コード    TextField(文字)
  productName: string;    // 商品名        TextField(文字)
  lotNo: string;          // ロット番号    TextField(文字)
  serialNo: string;       // シリアルNo    TextField(文字)
  detailRemarks: string;  // 備考          TextField(文字・多め)

  // ── 日付項目 ──────────────────────
  shipDate: string;       // 出荷日        TextField(date)
  expiryDate: string;     // 有効期限      TextField(date)

  // ── プルダウン（Select）─────────────
  warehouseCode: string;  // 倉庫コード   Select
  taxType: string;        // 税区分        Select
  unit: string;           // 単位          Select
  colorCode: string;      // 色コード      Select
  sizeCode: string;       // サイズ        Select
  origin: string;         // 産地          Select
  itemStatus: string;     // ステータス    Select

  // ── チェックボックス ─────────────
  optionFlag: boolean;    // オプション有無 Checkbox
  warrantyFlag: boolean;  // 保証有無       Checkbox
}

export interface OrderResponse {
  header: OrderHeader;
  details: OrderDetail[];
}

// ===== 選択肢定数 =====
export const WAREHOUSE_OPTIONS = [
  { value: 'WH-01', label: '第1倉庫' },
  { value: 'WH-02', label: '第2倉庫' },
  { value: 'WH-03', label: '第3倉庫' },
  { value: 'WH-04', label: '外部倉庫' },
];

export const TAX_TYPE_OPTIONS = [
  { value: '10', label: '課税(10%)' },
  { value: '8',  label: '軽減(8%)' },
  { value: '0',  label: '非課税' },
];

export const UNIT_OPTIONS = [
  { value: '個', label: '個' },
  { value: '箱', label: '箱' },
  { value: 'ケース', label: 'ケース' },
  { value: 'kg',  label: 'kg' },
];

export const COLOR_OPTIONS = [
  { value: 'RED',   label: '赤' },
  { value: 'BLUE',  label: '青' },
  { value: 'GREEN', label: '緑' },
  { value: 'WHITE', label: '白' },
  { value: 'BLACK', label: '黒' },
];

export const SIZE_OPTIONS = [
  { value: 'XS', label: 'XS' },
  { value: 'S',  label: 'S' },
  { value: 'M',  label: 'M' },
  { value: 'L',  label: 'L' },
  { value: 'XL', label: 'XL' },
];

export const ORIGIN_OPTIONS = [
  { value: 'DOM', label: '国内' },
  { value: 'CHN', label: '中国' },
  { value: 'USA', label: '米国' },
  { value: 'EU',  label: 'EU' },
];

export const ITEM_STATUS_OPTIONS = [
  { value: 'ACTIVE',  label: '有効' },
  { value: 'HOLD',    label: '保留' },
  { value: 'CANCEL',  label: 'キャンセル' },
];
