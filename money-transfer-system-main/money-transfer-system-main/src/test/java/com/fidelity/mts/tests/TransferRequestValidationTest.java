package com.fidelity.mts.tests;
 
import com.fidelity.mts.dto.TransferRequest;
import com.fidelity.mts.entity.Account;
import com.fidelity.mts.enums.AccountStatus;
import com.fidelity.mts.repo.AccountRepository;
import com.fidelity.mts.service.TransferServiceImpl;
 
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
 
import java.math.BigDecimal;
import java.util.Optional;
 
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
 
class TransferRequestValidationTest {
 
    @Mock
    private AccountRepository accountRepository;
 
    @InjectMocks
    private TransferServiceImpl transferService;
 
    private TransferRequest validRequest;
 
    private Account fromAccount;
    private Account toAccount;
 
    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
 
        
        fromAccount = new Account();
        fromAccount.setId(1L);
        fromAccount.setBalance(BigDecimal.valueOf(1000));
        fromAccount.setStatus(AccountStatus.ACTIVE);;
 
        toAccount = new Account();
        toAccount.setId(2L);
        toAccount.setBalance(BigDecimal.valueOf(500));
        toAccount.setStatus(AccountStatus.ACTIVE);
 
        
        validRequest = new TransferRequest();
        validRequest.setFromAccountid(1L);
        validRequest.setToAccountId(2L);
        validRequest.setAmount(BigDecimal.valueOf(100));
    }
 
    @Test
    void testValidRequest() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(fromAccount));
        when(accountRepository.findById(2L)).thenReturn(Optional.of(toAccount));
 
        assertDoesNotThrow(() -> transferService.validateTransfer(validRequest));
    }
 
    @Test
    void testInvalidAmount() {
        validRequest.setAmount(BigDecimal.valueOf(-10));
 
        assertThrows(IllegalArgumentException.class, () -> transferService.validateTransfer(validRequest), "Amount must be positive");
    }
 
    @Test
    void testNullFields() {
        TransferRequest invalidRequest = new TransferRequest();
 
        assertThrows(IllegalArgumentException.class, () -> transferService.validateTransfer(invalidRequest), "Source and destination accounts must be different");
    }
 
   
}