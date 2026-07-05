import axios from 'axios';
import { OrderDetail, OrderResponse } from '../types/order';

const BASE_URL = 'http://localhost:8080/api';

export const fetchOrder = async (headerId: number): Promise<OrderResponse> => {
  const res = await axios.get<OrderResponse>(`${BASE_URL}/orders/${headerId}`);
  return res.data;
};

// ===== フォールバック用ローカルダミーデータ生成 =====
export const generateDummyDetails = (count: number, headerId: number): OrderDetail[] => {
  const warehouses = ['WH-01', 'WH-02', 'WH-03', 'WH-04'];
  const taxTypes   = ['10', '8', '0'];
  const units      = ['個', '箱', 'ケース', 'kg'];
  const colors     = ['RED', 'BLUE', 'GREEN', 'WHITE', 'BLACK'];
  const sizes      = ['XS', 'S', 'M', 'L', 'XL'];
  const origins    = ['DOM', 'CHN', 'USA', 'EU'];
  const statuses   = ['ACTIVE', 'HOLD', 'CANCEL'];

  return Array.from({ length: count }, (_, i) => {
    const id = i + 1;
    const y = 2026 + (id % 3);
    const m = String((id % 12) + 1).padStart(2, '0');
    const d = String((id % 28) + 1).padStart(2, '0');
    return {
      detailId: id,
      headerId,
      unitPrice: 100 + id * 50,
      quantity: (id % 10) + 1,
      productCode: `PRD-${String(id).padStart(4, '0')}`,
      productName: `商品名${id}`,
      lotNo: `LOT-${String(id * 3).padStart(6, '0')}`,
      serialNo: `SER-${String(id).padStart(8, '0')}`,
      detailRemarks: id % 5 === 0 ? `備考テキスト ${id}` : '',
      shipDate: `2026-07-${d}`,
      expiryDate: `${y}-${m}-${d}`,
      warehouseCode: warehouses[id % 4],
      taxType: taxTypes[id % 3],
      unit: units[id % 4],
      colorCode: colors[id % 5],
      sizeCode: sizes[id % 5],
      origin: origins[id % 4],
      itemStatus: statuses[id % 3],
      optionFlag: id % 3 === 0,
      warrantyFlag: id % 2 === 0,
    };
  });
};

export const generateDummyHeader = () => ({
  headerId: 1,
  orderNo: 'ORD-00001',
  customerCode: 'CUST-001',
  customerName: '株式会社デモ商事',
  orderDate: '2026-06-30',
  deliveryDate: '2026-07-31',
  salesPerson: '田中 太郎',
  department: '営業一部',
  status: '受注済',
  remarks: '⚠️ バックエンド未接続 - ローカルダミーデータ使用中',
});
