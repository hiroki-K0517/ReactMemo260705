package com.demo.memo.model;

import java.time.LocalDate;

/**
 * 受注明細（30項目）
 * itemA = unitPrice × quantity （フロント側で計算するため初期値はそのまま返す）
 */
public class OrderDetail {
    private Long detailId;
    private Long headerId;
    // 計算対象2項目
    private int unitPrice;      // 単価
    private int quantity;       // 数量
    // itemA = unitPrice × quantity (computed on frontend)
    // 残り26項目（item01〜item26）
    private String item01;
    private String item02;
    private String item03;
    private String item04;
    private String item05;
    private String item06;
    private String item07;
    private String item08;
    private String item09;
    private String item10;
    private String item11;
    private String item12;
    private String item13;
    private String item14;
    private String item15;
    private String item16;
    private String item17;
    private String item18;
    private String item19;
    private String item20;
    private String item21;
    private String item22;
    private String item23;
    private String item24;
    private String item25;
    private String item26;
    private String productCode;
    private String productName;
    private LocalDate shipDate;
    private String warehouseCode;

    public OrderDetail() {}

    // getters & setters
    public Long getDetailId() { return detailId; }
    public void setDetailId(Long detailId) { this.detailId = detailId; }
    public Long getHeaderId() { return headerId; }
    public void setHeaderId(Long headerId) { this.headerId = headerId; }
    public int getUnitPrice() { return unitPrice; }
    public void setUnitPrice(int unitPrice) { this.unitPrice = unitPrice; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public String getItem01() { return item01; }
    public void setItem01(String item01) { this.item01 = item01; }
    public String getItem02() { return item02; }
    public void setItem02(String item02) { this.item02 = item02; }
    public String getItem03() { return item03; }
    public void setItem03(String item03) { this.item03 = item03; }
    public String getItem04() { return item04; }
    public void setItem04(String item04) { this.item04 = item04; }
    public String getItem05() { return item05; }
    public void setItem05(String item05) { this.item05 = item05; }
    public String getItem06() { return item06; }
    public void setItem06(String item06) { this.item06 = item06; }
    public String getItem07() { return item07; }
    public void setItem07(String item07) { this.item07 = item07; }
    public String getItem08() { return item08; }
    public void setItem08(String item08) { this.item08 = item08; }
    public String getItem09() { return item09; }
    public void setItem09(String item09) { this.item09 = item09; }
    public String getItem10() { return item10; }
    public void setItem10(String item10) { this.item10 = item10; }
    public String getItem11() { return item11; }
    public void setItem11(String item11) { this.item11 = item11; }
    public String getItem12() { return item12; }
    public void setItem12(String item12) { this.item12 = item12; }
    public String getItem13() { return item13; }
    public void setItem13(String item13) { this.item13 = item13; }
    public String getItem14() { return item14; }
    public void setItem14(String item14) { this.item14 = item14; }
    public String getItem15() { return item15; }
    public void setItem15(String item15) { this.item15 = item15; }
    public String getItem16() { return item16; }
    public void setItem16(String item16) { this.item16 = item16; }
    public String getItem17() { return item17; }
    public void setItem17(String item17) { this.item17 = item17; }
    public String getItem18() { return item18; }
    public void setItem18(String item18) { this.item18 = item18; }
    public String getItem19() { return item19; }
    public void setItem19(String item19) { this.item19 = item19; }
    public String getItem20() { return item20; }
    public void setItem20(String item20) { this.item20 = item20; }
    public String getItem21() { return item21; }
    public void setItem21(String item21) { this.item21 = item21; }
    public String getItem22() { return item22; }
    public void setItem22(String item22) { this.item22 = item22; }
    public String getItem23() { return item23; }
    public void setItem23(String item23) { this.item23 = item23; }
    public String getItem24() { return item24; }
    public void setItem24(String item24) { this.item24 = item24; }
    public String getItem25() { return item25; }
    public void setItem25(String item25) { this.item25 = item25; }
    public String getItem26() { return item26; }
    public void setItem26(String item26) { this.item26 = item26; }
    public String getProductCode() { return productCode; }
    public void setProductCode(String productCode) { this.productCode = productCode; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public LocalDate getShipDate() { return shipDate; }
    public void setShipDate(LocalDate shipDate) { this.shipDate = shipDate; }
    public String getWarehouseCode() { return warehouseCode; }
    public void setWarehouseCode(String warehouseCode) { this.warehouseCode = warehouseCode; }
}
