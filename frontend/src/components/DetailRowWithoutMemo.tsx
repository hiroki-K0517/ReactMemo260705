/**
 * DetailRowWithoutMemo
 * ❌ useMemo / React.memo なし
 * 親が re-render されると無条件で全行が再レンダリングされる。
 * 明細行は常に 20 個の入力コンポーネントを表示。
 */
import React, { useRef } from 'react';
import { TableCell, TableRow } from '@mui/material';
import { OrderDetail } from '../types/order';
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
  onChange: (updated: OrderDetail) => void;
}

const DetailRowWithoutMemo: React.FC<Props> = ({ detail, onChange }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  // useMemo なし → 毎回計算
  const itemA = detail.unitPrice * detail.quantity;

  const update = <K extends keyof OrderDetail>(key: K, val: OrderDetail[K]) =>
    onChange({ ...detail, [key]: val });

  return (
    <TableRow hover sx={{ '&:hover': { backgroundColor: '#fff3e0' } }}>
      {/* 再render数 */}
      <TableCell align="center" sx={{ fontSize: 11, color: '#e65100', fontWeight: 'bold', width: 40 }}>
        {renderCount.current}
      </TableCell>
      {/* 行No */}
      <TableCell align="right" sx={{ width: 40 }}>
        <DetailIdField value={detail.detailId} />
      </TableCell>
      {/* ① 単価 */}
      <TableCell align="right">
        <UnitPriceField value={detail.unitPrice} editing={true}
          onChange={v => update('unitPrice', v)} />
      </TableCell>
      {/* ② 数量 */}
      <TableCell align="right">
        <QuantityField value={detail.quantity} editing={true}
          onChange={v => update('quantity', v)} />
      </TableCell>
      {/* ③ 金額A */}
      <TableCell align="right">
        <ItemAField itemA={itemA} />
      </TableCell>
      {/* ④ 商品コード */}
      <TableCell>
        <ProductCodeField value={detail.productCode} editing={true}
          onChange={v => update('productCode', v)} />
      </TableCell>
      {/* ⑤ 商品名 */}
      <TableCell>
        <ProductNameField value={detail.productName} editing={true}
          onChange={v => update('productName', v)} />
      </TableCell>
      {/* ⑥ ロット番号 */}
      <TableCell>
        <LotNoField value={detail.lotNo} editing={true}
          onChange={v => update('lotNo', v)} />
      </TableCell>
      {/* ⑦ シリアルNo */}
      <TableCell>
        <SerialNoField value={detail.serialNo} editing={true}
          onChange={v => update('serialNo', v)} />
      </TableCell>
      {/* ⑧ 備考 */}
      <TableCell>
        <DetailRemarksField value={detail.detailRemarks} editing={true}
          onChange={v => update('detailRemarks', v)} />
      </TableCell>
      {/* ⑨ 出荷日 */}
      <TableCell>
        <ShipDateField value={detail.shipDate} editing={true}
          onChange={v => update('shipDate', v)} />
      </TableCell>
      {/* ⑩ 有効期限 */}
      <TableCell>
        <ExpiryDateField value={detail.expiryDate} editing={true}
          onChange={v => update('expiryDate', v)} />
      </TableCell>
      {/* ⑪ 倉庫 */}
      <TableCell>
        <WarehouseField value={detail.warehouseCode} editing={true}
          onChange={v => update('warehouseCode', v)} />
      </TableCell>
      {/* ⑫ 税区分 */}
      <TableCell>
        <TaxTypeField value={detail.taxType} editing={true}
          onChange={v => update('taxType', v)} />
      </TableCell>
      {/* ⑬ 単位 */}
      <TableCell>
        <UnitField value={detail.unit} editing={true}
          onChange={v => update('unit', v)} />
      </TableCell>
      {/* ⑭ 色 */}
      <TableCell>
        <ColorField value={detail.colorCode} editing={true}
          onChange={v => update('colorCode', v)} />
      </TableCell>
      {/* ⑮ サイズ */}
      <TableCell>
        <SizeField value={detail.sizeCode} editing={true}
          onChange={v => update('sizeCode', v)} />
      </TableCell>
      {/* ⑯ 産地 */}
      <TableCell>
        <OriginField value={detail.origin} editing={true}
          onChange={v => update('origin', v)} />
      </TableCell>
      {/* ⑰ ステータス */}
      <TableCell>
        <ItemStatusField value={detail.itemStatus} editing={true}
          onChange={v => update('itemStatus', v)} />
      </TableCell>
      {/* ⑱ オプション */}
      <TableCell align="center">
        <OptionFlagField value={detail.optionFlag} editing={true}
          onChange={v => update('optionFlag', v)} />
      </TableCell>
      {/* ⑲ 保証 */}
      <TableCell align="center">
        <WarrantyFlagField value={detail.warrantyFlag} editing={true}
          onChange={v => update('warrantyFlag', v)} />
      </TableCell>
    </TableRow>
  );
};

export default DetailRowWithoutMemo;
