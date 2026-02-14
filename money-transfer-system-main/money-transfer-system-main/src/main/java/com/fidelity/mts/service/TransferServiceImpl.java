package com.fidelity.mts.service;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.UUID;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fidelity.mts.dto.TransferRequest;
import com.fidelity.mts.dto.TransferResponse;
import com.fidelity.mts.entity.Account;
import com.fidelity.mts.entity.TransactionLog;
import com.fidelity.mts.enums.AccountStatus;
import com.fidelity.mts.enums.TransactionStatus;
import com.fidelity.mts.exceptions.AccountNotActiveException;
import com.fidelity.mts.exceptions.AccountNotFoundException;
import com.fidelity.mts.exceptions.DuplicateTransferException;
import com.fidelity.mts.exceptions.InsufficientBalanceException;
import com.fidelity.mts.repo.AccountRepository;
import com.fidelity.mts.repo.TransactionLogRepository;


@Service
public class TransferServiceImpl implements TransferService {

	@Autowired
    private AccountRepository accountRepository;
    @Autowired
    private TransactionLogRepository transactionLogRepository;

    @Override
    @Transactional
    public TransferResponse transfer(TransferRequest transferRequest) { 
        try {
            validateTransfer(transferRequest);
            Account fromAccount = accountRepository.findById(transferRequest.getFromAccountid())
                    .orElseThrow(() -> new AccountNotFoundException(transferRequest.getFromAccountid()));
            Account toAccount = accountRepository.findById(transferRequest.getToAccountId())
                    .orElseThrow(() -> new AccountNotFoundException(transferRequest.getToAccountId()));
            executeTransfer(fromAccount, toAccount, transferRequest.getAmount()); 
            accountRepository.save(fromAccount);
            accountRepository.save(toAccount);
            TransactionLog transactionLog = logTransaction(
                    transferRequest.getFromAccountid(),
                    transferRequest.getToAccountId(),
                    transferRequest.getAmount(),
                    TransactionStatus.SUCCESS,
                    null
            );  
            return buildSuccessResponse(transactionLog, transferRequest);
        } catch (Exception e) {  
            logTransaction(
                    transferRequest.getFromAccountid(),
                    transferRequest.getToAccountId(),
                    transferRequest.getAmount(),
                    TransactionStatus.FAILED,
                    e.getMessage()
             
            );
               
            throw e;
        }
    }
  
    @Override
    public void validateTransfer(TransferRequest transferRequest) {
        
        if (transferRequest.getFromAccountid()==transferRequest.getToAccountId()) {
            throw new IllegalArgumentException("Source and destination accounts must be different");
        }
        if (transferRequest.getAmount() == null || transferRequest.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }      
        Account fromAccount = accountRepository.findById(transferRequest.getFromAccountid())
                .orElseThrow(() -> new AccountNotFoundException(transferRequest.getFromAccountid()));
        Account toAccount = accountRepository.findById(transferRequest.getToAccountId())
                .orElseThrow(() -> new AccountNotFoundException(transferRequest.getToAccountId()));       
        if (!fromAccount.isActive()) {
            throw new AccountNotActiveException(transferRequest.getFromAccountid());
        }   
        if (!toAccount.isActive()) {
            throw new AccountNotActiveException(transferRequest.getToAccountId());
        }   
        if (fromAccount.getBalance().compareTo(transferRequest.getAmount()) < 0) {
            throw new InsufficientBalanceException(fromAccount.getBalance(), transferRequest.getAmount());
        }    
    }

    
    @Override
    @Transactional
    public void executeTransfer(Account fromAccount, Account toAccount, BigDecimal amount) {    
        fromAccount.debit(amount);
        toAccount.credit(amount);      
    }
    
    private TransactionLog logTransaction(Long fromAccountId, Long toAccountId, BigDecimal amount,
                                          TransactionStatus status, String failureReason) {
        TransactionLog log = new TransactionLog();
        log.setId(UUID.randomUUID());
        log.setFromAccountid(fromAccountId);
        log.setToAccountid(toAccountId);
        log.setAmount(amount);
        log.setStatus(status);
        log.setFailureReason(failureReason);
        String acname = accountRepository.findById(fromAccountId).get().getHolderName();
        String prefix = acname.length() >= 4 ? acname.substring(0, 4) : acname; 
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyMMddHHmm"); 
        String timestamp = LocalDateTime.now().format(formatter); 
        String idempotencyKey = (prefix + timestamp + fromAccountId).toUpperCase();
        log.setIdempotencyKey(idempotencyKey);
        findByidempotencyKey(idempotencyKey);
        log.setCreatedOn(Timestamp.valueOf(LocalDateTime.now()));
        TransactionLog savedLog = transactionLogRepository.save(log);
        return savedLog;
    }
    private TransferResponse buildSuccessResponse(TransactionLog transactionLog, TransferRequest request) {
        TransferResponse response = new TransferResponse();
        response.setTransactionId(transactionLog.getId());
        response.setStatus(AccountStatus.ACTIVE);
        response.setMessage("Transfer completed");
        response.setDebitedFrom(request.getFromAccountid());
        response.setCreditedTo(request.getToAccountId());
        response.setAmount(request.getAmount());
        return response;
    }

	@Override
	public List<TransactionLog> findByidempotencyKey(String idempotencyKey) {
		List<TransactionLog> idemids = transactionLogRepository.findByidempotencyKey(idempotencyKey);
		if (idemids.size() != 0)
			throw new DuplicateTransferException(idempotencyKey);
		return null;
	}
}