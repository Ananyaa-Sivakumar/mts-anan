package com.fidelity.mts.dto;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.util.UUID;

import com.fidelity.mts.enums.AccountStatus;
import com.fidelity.mts.enums.TransactionStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Id;

public class TransactionResponse {
	private Long fromAccountid;
	private String fromName;
	private UUID id;
	private Long toAccountid;
	private String toName;
	private Timestamp createdOn;
	private BigDecimal amount;
	private TransactionStatus status;
	private String idempotencyKey;
	public TransactionResponse(Long fromAccountid, String fromName, UUID id, Long toAccountid, String toName,
			Timestamp createdOn, BigDecimal amount, TransactionStatus status, String idempotencyKey) {
		super();
		this.fromAccountid = fromAccountid;
		this.fromName = fromName;
		this.id = id;
		this.toAccountid = toAccountid;
		this.toName = toName;
		this.createdOn = createdOn;
		this.amount = amount;
		this.status = status;
		this.idempotencyKey = idempotencyKey;
	}
	public Long getFromAccountid() {
		return fromAccountid;
	}
	public void setFromAccountid(Long fromAccountid) {
		this.fromAccountid = fromAccountid;
	}
	public String getFromName() {
		return fromName;
	}
	public void setFromName(String fromName) {
		this.fromName = fromName;
	}
	public UUID getId() {
		return id;
	}
	public void setId(UUID id) {
		this.id = id;
	}
	public Long getToAccountid() {
		return toAccountid;
	}
	public void setToAccountid(Long toAccountid) {
		this.toAccountid = toAccountid;
	}
	public String getToName() {
		return toName;
	}
	public void setToName(String toName) {
		this.toName = toName;
	}
	public Timestamp getCreatedOn() {
		return createdOn;
	}
	public void setCreatedOn(Timestamp createdOn) {
		this.createdOn = createdOn;
	}
	public BigDecimal getAmount() {
		return amount;
	}
	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}
	public TransactionStatus getStatus() {
		return status;
	}
	public void setStatus(TransactionStatus status) {
		this.status = status;
	}
	public String getIdempotencyKey() {
		return idempotencyKey;
	}
	public void setIdempotencyKey(String idempotencyKey) {
		this.idempotencyKey = idempotencyKey;
	}

	
	
}
