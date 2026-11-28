package com.droidinspector.data.local.db

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface DiagnosticDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(snapshot: DiagnosticSnapshotEntity)

    @Query("SELECT * FROM diagnostic_snapshots ORDER BY timestampMillis DESC LIMIT :limit")
    fun observeRecent(limit: Int = 30): Flow<List<DiagnosticSnapshotEntity>>

    @Query("DELETE FROM diagnostic_snapshots WHERE id NOT IN (SELECT id FROM diagnostic_snapshots ORDER BY timestampMillis DESC LIMIT :keepCount)")
    suspend fun pruneOld(keepCount: Int = 60)
}
