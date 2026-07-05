package com.demo.memo.model;

import java.time.LocalDate;

/**
 * 受注ヘッダー
 */
public class OrderHeader {
    private Long headerId;
    private String orderNo;
    private String customerCode;
    private String customerName;
    private LocalDate orderDate;
    private LocalDate deliveryDate;
    private String salesPerson;
    private String department;
    private String status;
    private String remarks;

    public OrderHeader() {}

    public OrderHeader(Long headerId, String orderNo, String customerCode,
                       String customerName, LocalDate orderDate, LocalDate deliveryDate,
                       String salesPerson, String department, String status, String remarks) {
        this.headerId = headerId;
        this.orderNo = orderNo;
        this.customerCode = customerCode;
        this.customerName = customerName;
        this.orderDate = orderDate;
        this.deliveryDate = deliveryDate;
        this.salesPerson = salesPerson;
        this.department = department;
        this.status = status;
        this.remarks = remarks;
    }

    public Long getHeaderId() { return headerId; }
    public void setHeaderId(Long headerId) { this.headerId = headerId; }
    public String getOrderNo() { return orderNo; }
    public void setOrderNo(String orderNo) { this.orderNo = orderNo; }
    public String getCustomerCode() { return customerCode; }
    public void setCustomerCode(String customerCode) { this.customerCode = customerCode; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public LocalDate getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDate orderDate) { this.orderDate = orderDate; }
    public LocalDate getDeliveryDate() { return deliveryDate; }
    public void setDeliveryDate(LocalDate deliveryDate) { this.deliveryDate = deliveryDate; }
    public String getSalesPerson() { return salesPerson; }
    public void setSalesPerson(String salesPerson) { this.salesPerson = salesPerson; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}
