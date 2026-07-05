package com.demo.memo.service;

import com.demo.memo.model.OrderDetail;
import com.demo.memo.model.OrderHeader;
import com.demo.memo.model.OrderResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private static final int DETAIL_COUNT = 50;

    /**
     * ダミーデータを生成して返す。
     * 50明細、1明細30項目。
     */
    public OrderResponse getOrder(Long headerId) {
        OrderHeader header = buildHeader(headerId);
        List<OrderDetail> details = buildDetails(headerId, DETAIL_COUNT);
        return new OrderResponse(header, details);
    }

    private OrderHeader buildHeader(Long headerId) {
        return new OrderHeader(
            headerId,
            "ORD-" + String.format("%05d", headerId),
            "CUST-001",
            "株式会社デモ商事",
            LocalDate.of(2026, 6, 30),
            LocalDate.of(2026, 7, 31),
            "田中 太郎",
            "営業一部",
            "受注済",
            "useMemo検証用ダミーデータ"
        );
    }

    private List<OrderDetail> buildDetails(Long headerId, int count) {
        List<OrderDetail> list = new ArrayList<>();
        String[] warehouses = {"WH-01", "WH-02", "WH-03", "WH-04"};
        for (int i = 1; i <= count; i++) {
            OrderDetail d = new OrderDetail();
            d.setDetailId((long) i);
            d.setHeaderId(headerId);
            d.setUnitPrice(100 + (i * 50));       // 単価
            d.setQuantity(i % 10 + 1);             // 数量 (1〜10)
            // itemA = unitPrice × quantity はフロントで計算
            d.setProductCode("PRD-" + String.format("%04d", i));
            d.setProductName("商品名" + i);
            d.setShipDate(LocalDate.of(2026, 7, (i % 28) + 1));
            d.setWarehouseCode(warehouses[i % 4]);
            // 汎用項目
            d.setItem01("備考A-" + i);
            d.setItem02("備考B-" + i);
            d.setItem03("備考C-" + i);
            d.setItem04("区分1-" + (i % 3));
            d.setItem05("区分2-" + (i % 5));
            d.setItem06("フラグ" + (i % 2 == 0 ? "有" : "無"));
            d.setItem07("担当者-" + (i % 10 + 1));
            d.setItem08("原価区分-" + (i % 4));
            d.setItem09("税区分-" + (i % 2 == 0 ? "課税" : "非課税"));
            d.setItem10("管理コード-" + i);
            d.setItem11("ロット番号-" + String.format("%06d", i * 3));
            d.setItem12("シリアル-" + String.format("%08d", i));
            d.setItem13("バーコード-" + String.format("%013d", (long) i * 1000));
            d.setItem14("単位-" + (i % 3 == 0 ? "個" : i % 3 == 1 ? "箱" : "ケース"));
            d.setItem15("入数-" + (i % 10 + 1));
            d.setItem16("重量-" + (i * 0.5));
            d.setItem17("体積-" + (i * 0.25));
            d.setItem18("色コード-" + String.format("%03d", i % 20));
            d.setItem19("サイズコード-" + (i % 5));
            d.setItem20("産地-" + (i % 3 == 0 ? "国内" : "海外"));
            d.setItem21("認証番号-" + String.format("%010d", i));
            d.setItem22("保証期間-" + (i % 12 + 1) + "ヶ月");
            d.setItem23("有効期限-202" + (i % 5 + 7) + "/12");
            d.setItem24("付属品フラグ-" + (i % 2));
            d.setItem25("レビューコード-" + (i % 10));
            d.setItem26("特記事項-" + i);
            list.add(d);
        }
        return list;
    }
}
