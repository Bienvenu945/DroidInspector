package com.droidinspector.data.local.db

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "diagnostic_snapshots")
data class DiagnosticSnapshotEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0L,
    val timestampMillis: Long,
    val batteryPercentage: Int,
    val batteryTempCelsius: Float,
    val ramUsagePercentage: Float
)
