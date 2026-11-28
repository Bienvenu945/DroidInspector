package com.droidinspector.di

import android.content.Context
import androidx.room.Room
import com.droidinspector.data.local.db.DiagnosticDao
import com.droidinspector.data.local.db.DroidInspectorDatabase
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {

    @Provides
    @Singleton
    fun provideDatabase(
        @ApplicationContext context: Context
    ): DroidInspectorDatabase {
        return Room.databaseBuilder(
            context,
            DroidInspectorDatabase::class.java,
            "droid_inspector_x.db"
        ).fallbackToDestructiveMigration().build()
    }

    @Provides
    fun provideDiagnosticDao(database: DroidInspectorDatabase): DiagnosticDao {
        return database.diagnosticDao()
    }
}
