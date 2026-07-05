/**
 * DetailRowClickEdit
 * ✅ React.memo + useMemo あり + 前後±1行範囲クリック編集モード
 *
 * editRole によって3種類の表示状態がある:
 *   'focus' : クリックされた中心行  → 濃い青背景・入力コンポーネント表示
 *   'prev'  : 中心行の1つ前の行    → 薄い青背景・入力コンポーネント表示
 *   'next'  : 中心行の1つ後の行    → 薄い青背景・入力コンポーネント表示
 *   'none'  : それ以外の行         → ラベル表示のみ（コンポーネント最小）
 *
 * 実験ポイント:
 *   - 別の行をクリックすると旧範囲の3行 + 新範囲の3行だけが再レンダリングされる
 *   - 範囲外の行は React.memo により再レンダリングをスキップする
 *   - 同じ行をクリックし直しても editRole が変わらないため再レンダリングされない
 */
import React, { memo, useMemo, useRef } from 'react';
import { TableCell, TableRow, Tooltip, Typography } from '@mui/material';
import { OrderDetail } from '../types/order';
import { EditRole } from './DetailTable';
import {
  DetailIdField, UnitPriceField, QuantityField, ItemAField,
  ProductCodeField, ProductNameField, LotNoField, SerialNoField,
  DetailRemarksField, ShipDateField, ExpiryDateField,
  WarehouseField, TaxTypeField, UnitField,
  ColorField, SizeField, OriginField, ItemStatusField,
  OptionFlagField, WarrantyFlagField,
} from './DetailFields';

interface Props {
  detail: OrderDetail;
  editRole: EditRole;
  rowIndex: number;
  onRowClick: (index: number) => void;
  /**
   * Tabキー等でこの行の子要素にフォーカスが来たときに呼ばれる。
   * focusedIndex をこの行に更新するために使用。
   */
  onRowFocus: (index: number) => void;
  onChange: (updated: OrderDetail) => void;
  /** 自動スクロール用に tr 要素の ref を外部に渡す */
  rowRef?: (el: HTMLTableRowElement | null) => void;
}

// ── editRole ごとのスタイル定義 ───────────────────────────────────
const ROLE_STYLE: Record<EditRole, {
  bg: string;
  hoverBg: string;
  cursor: string;
  outline: string;
  countColor: string;
  label: string;
}> = {
  focus: {
    bg: '#e3f2fd',
    hoverBg: '#e3f2fd',
    cursor: 'pointer',
    outline: '2px solid #1565c0',
    countColor: '#0d47a1',
    label: '中心行（クリック済） — 別の行をクリックで移動',
  },
  prev: {
    bg: '#f0f7ff',
    hoverBg: '#e8f4ff',
    cursor: 'pointer',
    outline: '1px dashed #90caf9',
    countColor: '#1565c0',
    label: '前行（入力モード） — クリックでこの行を中心に',
  },
  next: {
    bg: '#f0f7ff',
    hoverBg: '#e8f4ff',
    cursor: 'pointer',
    outline: '1px dashed #90caf9',
    countColor: '#1565c0',
    label: '後行（入力モード） — クリックでこの行を中心に',
  },
  none: {
    bg: 'transparent',
    hoverBg: '#f5f5f5',
    cursor: 'pointer',
    outline: 'none',
    countColor: '#aaa',
    label: 'ラベル表示中 — クリックで入力モードに',
  },
};

const DetailRowClickEdit: React.FC<Props> = memo(
  ({ detail, editRole, rowIndex, onRowClick, onRowFocus, onChange, rowRef }) => {
    const renderCount = useRef(0);
    renderCount.current += 1;

    // ✅ useMemo: unitPrice または quantity が変わったときだけ再計算
    const itemA = useMemo(
      () => detail.unitPrice * detail.quantity,
      [detail.unitPrice, detail.quantity]
    );

    const isEditing = editRole !== 'none';
    const style = ROLE_STYLE[editRole];

    const update = <K extends keyof OrderDetail>(key: K, val: OrderDetail[K]) =>
      onChange({ ...detail, [key]: val });

    const roleTag =
      editRole === 'focus' ? '●' :
      editRole === 'prev'  ? '↑' :
      editRole === 'next'  ? '↓' : '';

    return (
      <Tooltip title={style.label} placement="left" arrow>
        <TableRow
          ref={rowRef}
          onClick={() => onRowClick(rowIndex)}
          onFocus={(e) => {
            // 同じ tr 内でのフォーカス移動（例: input→select）はスキップ
            // relatedTarget が同じ tr の中にある場合は何もしない
            const tr = e.currentTarget;
            if (tr.contains(e.relatedTarget as Node)) return;
            onRowFocus(rowIndex);
          }}
          sx={{
            backgroundColor: style.bg,
            outline: style.outline,
            cursor: style.cursor,
            '&:hover': { backgroundColor: style.hoverBg },
            // フォーカス行は上下に太いボーダーで視覚的に強調
            ...(editRole === 'focus' && {
              borderTop: '2px solid #1565c0',
              borderBottom: '2px solid #1565c0',
            }),
          }}
        >
          {/* 再render数 + 役割アイコン */}
          <TableCell
            align="center"
            sx={{ fontSize: 11, fontWeight: 'bold', width: 40, color: style.countColor }}
          >
            <Typography component="span" sx={{ fontSize: 10, display: 'block', lineHeight: 1 }}>
              {roleTag}
            </Typography>
            {renderCount.current}
          </TableCell>

          {/* 行No */}
          <TableCell align="right" sx={{ width: 40 }}>
            <DetailIdField value={detail.detailId} />
          </TableCell>

          {/* ① 単価 */}
          <TableCell align="right">
            <UnitPriceField value={detail.unitPrice} editing={isEditing}
              onChange={v => update('unitPrice', v)} />
          </TableCell>
          {/* ② 数量 */}
          <TableCell align="right">
            <QuantityField value={detail.quantity} editing={isEditing}
              onChange={v => update('quantity', v)} />
          </TableCell>
          {/* ③ 金額A */}
          <TableCell align="right">
            <ItemAField itemA={itemA} />
          </TableCell>
          {/* ④ 商品コード */}
          <TableCell>
            <ProductCodeField value={detail.productCode} editing={isEditing}
              onChange={v => update('productCode', v)} />
          </TableCell>
          {/* ⑤ 商品名 */}
          <TableCell>
            <ProductNameField value={detail.productName} editing={isEditing}
              onChange={v => update('productName', v)} />
          </TableCell>
          {/* ⑥ ロット番号 */}
          <TableCell>
            <LotNoField value={detail.lotNo} editing={isEditing}
              onChange={v => update('lotNo', v)} />
          </TableCell>
          {/* ⑦ シリアルNo */}
          <TableCell>
            <SerialNoField value={detail.serialNo} editing={isEditing}
              onChange={v => update('serialNo', v)} />
          </TableCell>
          {/* ⑧ 備考 */}
          <TableCell>
            <DetailRemarksField value={detail.detailRemarks} editing={isEditing}
              onChange={v => update('detailRemarks', v)} />
          </TableCell>
          {/* ⑨ 出荷日 */}
          <TableCell>
            <ShipDateField value={detail.shipDate} editing={isEditing}
              onChange={v => update('shipDate', v)} />
          </TableCell>
          {/* ⑩ 有効期限 */}
          <TableCell>
            <ExpiryDateField value={detail.expiryDate} editing={isEditing}
              onChange={v => update('expiryDate', v)} />
          </TableCell>
          {/* ⑪ 倉庫 */}
          <TableCell>
            <WarehouseField value={detail.warehouseCode} editing={isEditing}
              onChange={v => update('warehouseCode', v)} />
          </TableCell>
          {/* ⑫ 税区分 */}
          <TableCell>
            <TaxTypeField value={detail.taxType} editing={isEditing}
              onChange={v => update('taxType', v)} />
          </TableCell>
          {/* ⑬ 単位 */}
          <TableCell>
            <UnitField value={detail.unit} editing={isEditing}
              onChange={v => update('unit', v)} />
          </TableCell>
          {/* ⑭ 色 */}
          <TableCell>
            <ColorField value={detail.colorCode} editing={isEditing}
              onChange={v => update('colorCode', v)} />
          </TableCell>
          {/* ⑮ サイズ */}
          <TableCell>
            <SizeField value={detail.sizeCode} editing={isEditing}
              onChange={v => update('sizeCode', v)} />
          </TableCell>
          {/* ⑯ 産地 */}
          <TableCell>
            <OriginField value={detail.origin} editing={isEditing}
              onChange={v => update('origin', v)} />
          </TableCell>
          {/* ⑰ ステータス */}
          <TableCell>
            <ItemStatusField value={detail.itemStatus} editing={isEditing}
              onChange={v => update('itemStatus', v)} />
          </TableCell>
          {/* ⑱ オプション */}
          <TableCell align="center">
            <OptionFlagField value={detail.optionFlag} editing={isEditing}
              onChange={v => update('optionFlag', v)} />
          </TableCell>
          {/* ⑲ 保証 */}
          <TableCell align="center">
            <WarrantyFlagField value={detail.warrantyFlag} editing={isEditing}
              onChange={v => update('warrantyFlag', v)} />
          </TableCell>
        </TableRow>
      </Tooltip>
    );
  }
);

DetailRowClickEdit.displayName = 'DetailRowClickEdit';
export default DetailRowClickEdit;
