package com.droidinspector.data.local.db

import androidx.room.Database
import androidx.room.RoomDatabase

@Database(
    entities = [DiagnosticSnapshotEntity::class],
    version = 1,
    exportSchema = false
)
abstract class DroidInspectorDatabase : RoomDatabase() {
    abstract fun diagnosticDao(): DiagnosticDao
}
