package com.audit.dashboard.repository;

import com.audit.dashboard.model.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long>, JpaSpecificationExecutor<ActivityLog> {
    
    List<ActivityLog> findTop10ByIsDeletedFalseOrderByTimestampDesc();
    
    ActivityLog findFirstByOrderByIdDesc();
    
    long countByIsDeletedFalse();
    
    long countByActionAndStatusAndIsDeletedFalse(String action, String status);

    long countByStatusAndIsDeletedFalse(String status);
    
    @Query("SELECT COUNT(DISTINCT a.username) FROM ActivityLog a WHERE a.username IS NOT NULL AND a.isDeleted = false")
    long countDistinctUsernames();

    @Query("SELECT a.severity, COUNT(a) FROM ActivityLog a WHERE a.isDeleted = false GROUP BY a.severity")
    List<Object[]> countBySeverityGroup();

    @Query("SELECT a.status, COUNT(a) FROM ActivityLog a WHERE a.isDeleted = false GROUP BY a.status")
    List<Object[]> countByStatusGroup();
}
