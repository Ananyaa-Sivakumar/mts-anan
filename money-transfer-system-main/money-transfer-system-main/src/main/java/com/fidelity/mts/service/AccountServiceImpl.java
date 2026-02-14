package com.fidelity.mts.service;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fidelity.mts.dto.TransactionResponse;
import com.fidelity.mts.entity.Account;
import com.fidelity.mts.entity.TransactionLog;
import com.fidelity.mts.enums.TransactionStatus;
import com.fidelity.mts.exceptions.AccountNotFoundException;
import com.fidelity.mts.repo.AccountRepository;
import com.fidelity.mts.repo.TransactionLogRepository;

@Service
public class AccountServiceImpl implements AccountService{
	
	@Autowired
	private AccountRepository accountrepo;
	@Autowired
	private TransactionLogRepository transactionLogRepository;

	@Override
	public String addAccount(Account account) {
		account.setVersion(1);
		accountrepo.save(account);
		return "Account added";
	}

	@Override
	public Account getAccount(long id) {
		Optional<Account> optional=accountrepo.findById(id);
		if(!optional.isPresent()) 
			throw new AccountNotFoundException(id);
		return optional.get();
	}

	@Override
	public BigDecimal getBalance(long id) {
		Optional<Account> optional=accountrepo.findById(id);
		if(!optional.isPresent()) 
			throw new AccountNotFoundException(id);
		return optional.get().getBalance();
	}

	
//	@Override
//	public List<TransactionLog> getTransactions(Long accountId) {
//		
//	    Optional<List<TransactionLog>> debitTransactions = transactionLogRepository.findByFromAccountid(accountId); 
//	    Optional<List<TransactionLog>> creditTransactions = transactionLogRepository.findByToAccountid(accountId); 
//	    List<TransactionLog> transactions = new ArrayList<>();
//	    debitTransactions.ifPresent(transactions::addAll);
//	    creditTransactions.ifPresent(transactions::addAll);   
//	    if (transactions.isEmpty()) {
//	        throw new AccountNotFoundException();
//	    }
//	    return transactions;
//	}
	
	@Override
	public List<TransactionResponse> getTransactions(Long accountId) {
	 
	    Optional<List<TransactionLog>> debitTransactions =
	            transactionLogRepository.findByFromAccountid(accountId);
	 
	    Optional<List<TransactionLog>> creditTransactions =
	            transactionLogRepository.findByToAccountid(accountId);
	 
	    List<TransactionLog> transactions = new ArrayList<>();
	 
	    debitTransactions.ifPresent(transactions::addAll);
	    creditTransactions.ifPresent(transactions::addAll);
	 
	    if (transactions.isEmpty()) {
	        throw new AccountNotFoundException();
	    }
	 
	    return transactions.stream().map(tx -> {
	    	 
	        Account from =
	            accountrepo.findById(tx.getFromAccountid()).orElse(null);
	     
	        Account to =
	            accountrepo.findById(tx.getToAccountid()).orElse(null);
	     
	        return new TransactionResponse(
	                tx.getFromAccountid(),
	                from != null ? from.getHolderName() : null,
	                tx.getId(),
	                tx.getToAccountid(),
	                to != null ? to.getHolderName() : null,
	    	        tx.getCreatedOn(),
	                tx.getAmount(),
	                tx.getStatus(),
	                tx.getIdempotencyKey()
	        );
	     
	    }).collect(Collectors.toList());
	}

	@Override
	public List<Account> getAccounts() {
		return accountrepo.findAll();
	}



	
}
