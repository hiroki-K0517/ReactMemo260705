/**
 * DetailFields.tsx
 *
 * 明細行の 20 入力コンポーネント定義。
 * 各フィールドには「ラベル表示」と「入力コンポーネント」の2モードがある。
 *
 * 入力種別:
 *   TextField(数値) : unitPrice, quantity
 *   TextField(文字) : productCode, productName, lotNo, serialNo, detailRemarks
 *   TextField(date) : shipDate, expiryDate
 *   Select          : warehouseCode, taxType, unit, colorCode, sizeCode, origin, itemStatus
 *   Checkbox        : optionFlag, warrantyFlag
 *   ReadOnly        : itemA (= unitPrice × quantity)
 */
import React from 'react';
import {
  Checkbox, MenuItem, Select, TextField, Tooltip, Typography,
} from '@mui/material';
import {
  COLOR_OPTIONS, ITEM_STATUS_OPTIONS, ORIGIN_OPTIONS,
  SIZE_OPTIONS, TAX_TYPE_OPTIONS, UNIT_OPTIONS, WAREHOUSE_OPTIONS,
} from '../types/order';

// ── 共通スタイル ────────────────────────────────────────────
const TEXT_INPUT_STYLE = { fontSize: 11, padding: '2px 4px' };
const NUM_INPUT_STYLE  = { ...TEXT_INPUT_STYLE, textAlign: 'right' as const };
const SELECT_STYLE     = { fontSize: 11, height: 24, minWidth: 80 };
const LABEL_STYLE      = { fontSize: 11, cursor: 'default', display: 'block', whiteSpace: 'nowrap' as const };

// ── 汎用ヘルパー ──────────────────────────────────────────────
const LabelCell: React.FC<{ value: string | number | boolean; tooltip?: string }> = ({ value, tooltip }) => {
  const text = typeof value === 'boolean' ? (value ? '✓' : '−') : String(value ?? '');
  return tooltip ? (
    <Tooltip title={tooltip} placement="top">
      <Typography sx={LABEL_STYLE} component="span">{text}</Typography>
    </Tooltip>
  ) : (
    <Typography sx={LABEL_STYLE} component="span">{text}</Typography>
  );
};

const labelOf = (options: { value: string; label: string }[], val: string) =>
  options.find(o => o.value === val)?.label ?? val;

// ================================================================
//  各フィールドのラベル表示 / 入力コンポーネント
// ================================================================

// ① 単価 ─────────────────────────────────────────────────────
export const UnitPriceField: React.FC<{
  value: number; editing: boolean;
  onChange: (v: number) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField type="number" size="small" value={value}
      onChange={e => onChange(Number(e.target.value))}
      slotProps={{ htmlInput: { style: { ...NUM_INPUT_STYLE, width: 80 } } }}
    />
  ) : <LabelCell value={value.toLocaleString()} />;

// ② 数量 ─────────────────────────────────────────────────────
export const QuantityField: React.FC<{
  value: number; editing: boolean;
  onChange: (v: number) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField type="number" size="small" value={value}
      onChange={e => onChange(Number(e.target.value))}
      slotProps={{ htmlInput: { style: { ...NUM_INPUT_STYLE, width: 60 } } }}
    />
  ) : <LabelCell value={value.toLocaleString()} />;

// ③ 金額A（計算・読み取り専用）────────────────────────────────
export const ItemAField: React.FC<{ itemA: number }> = ({ itemA }) => (
  <Typography sx={{ ...LABEL_STYLE, fontWeight: 'bold', color: '#1565c0' }}>
    {itemA.toLocaleString()}
  </Typography>
);

// ④ 商品コード ────────────────────────────────────────────────
export const ProductCodeField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 90 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑤ 商品名 ────────────────────────────────────────────────────
export const ProductNameField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 110 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑥ ロット番号 ────────────────────────────────────────────────
export const LotNoField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 100 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑦ シリアルNo ───────────────────────────────────────────────
export const SerialNoField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 100 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑧ 備考 ──────────────────────────────────────────────────────
export const DetailRemarksField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 120 } } }}
    />
  ) : <LabelCell value={value} tooltip={value || undefined} />;

// ⑨ 出荷日 ────────────────────────────────────────────────────
export const ShipDateField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField type="date" size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 120 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑩ 有効期限 ──────────────────────────────────────────────────
export const ExpiryDateField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <TextField type="date" size="small" value={value}
      onChange={e => onChange(e.target.value)}
      slotProps={{ htmlInput: { style: { ...TEXT_INPUT_STYLE, width: 120 } } }}
    />
  ) : <LabelCell value={value} />;

// ⑪ 倉庫コード（Select）─────────────────────────────────────
export const WarehouseField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {WAREHOUSE_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(WAREHOUSE_OPTIONS, value)} />;

// ⑫ 税区分（Select）─────────────────────────────────────────
export const TaxTypeField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {TAX_TYPE_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(TAX_TYPE_OPTIONS, value)} />;

// ⑬ 単位（Select）───────────────────────────────────────────
export const UnitField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {UNIT_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(UNIT_OPTIONS, value)} />;

// ⑭ 色コード（Select）───────────────────────────────────────
export const ColorField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {COLOR_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(COLOR_OPTIONS, value)} />;

// ⑮ サイズ（Select）─────────────────────────────────────────
export const SizeField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {SIZE_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(SIZE_OPTIONS, value)} />;

// ⑯ 産地（Select）───────────────────────────────────────────
export const OriginField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {ORIGIN_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(ORIGIN_OPTIONS, value)} />;

// ⑰ ステータス（Select）─────────────────────────────────────
export const ItemStatusField: React.FC<{
  value: string; editing: boolean;
  onChange: (v: string) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Select size="small" value={value}
      onChange={e => onChange(e.target.value)}
      sx={SELECT_STYLE}>
      {ITEM_STATUS_OPTIONS.map(o => <MenuItem key={o.value} value={o.value} sx={{ fontSize: 11 }}>{o.label}</MenuItem>)}
    </Select>
  ) : <LabelCell value={labelOf(ITEM_STATUS_OPTIONS, value)} />;

// ⑱ オプションフラグ（Checkbox）──────────────────────────────
export const OptionFlagField: React.FC<{
  value: boolean; editing: boolean;
  onChange: (v: boolean) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Checkbox checked={value} size="small"
      onChange={e => onChange(e.target.checked)}
      sx={{ p: 0 }} />
  ) : <LabelCell value={value} />;

// ⑲ 保証フラグ（Checkbox）────────────────────────────────────
export const WarrantyFlagField: React.FC<{
  value: boolean; editing: boolean;
  onChange: (v: boolean) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    <Checkbox checked={value} size="small"
      onChange={e => onChange(e.target.checked)}
      sx={{ p: 0 }} />
  ) : <LabelCell value={value} />;

// ⑳ 行No（固定表示）──────────────────────────────────────────
export const DetailIdField: React.FC<{ value: number }> = ({ value }) => (
  <Typography sx={{ ...LABEL_STYLE, textAlign: 'right' }}>{value}</Typography>
);
