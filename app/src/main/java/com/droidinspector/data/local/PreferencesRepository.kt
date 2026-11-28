package com.droidinspector.data.local

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.emptyPreferences
import androidx.datastore.preferences.core.longPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.droidinspector.core.theme.AppThemeStyle
import dagger.hilt.android.qualifiers.ApplicationContext
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.map
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "droid_inspector_prefs")

@Singleton
class PreferencesRepository @Inject constructor(
    @ApplicationContext private val context: Context
) {
    private object Keys {
        val THEME_ID = stringPreferencesKey("theme_id")
        val REFRESH_INTERVAL_MS = longPreferencesKey("refresh_interval_ms")
        val LAST_SAF_TREE_URI = stringPreferencesKey("last_saf_tree_uri")
    }

    private val safeData: Flow<Preferences> = context.dataStore.data.catch { exception ->
        if (exception is IOException) emit(emptyPreferences()) else throw exception
    }

    val selectedTheme: Flow<AppThemeStyle> = safeData.map { prefs ->
        AppThemeStyle.fromId(prefs[Keys.THEME_ID])
    }

    val refreshIntervalMs: Flow<Long> = safeData.map { prefs ->
        prefs[Keys.REFRESH_INTERVAL_MS] ?: 2000L
    }

    val lastSafTreeUri: Flow<String?> = safeData.map { prefs ->
        prefs[Keys.LAST_SAF_TREE_URI]
    }

    suspend fun setTheme(theme: AppThemeStyle) {
        context.dataStore.edit { prefs ->
            prefs[Keys.THEME_ID] = theme.id
        }
    }

    suspend fun setRefreshIntervalMs(intervalMs: Long) {
        context.dataStore.edit { prefs ->
            prefs[Keys.REFRESH_INTERVAL_MS] = intervalMs
        }
    }

    suspend fun setLastSafTreeUri(uriString: String?) {
        context.dataStore.edit { prefs ->
            if (uriString == null) {
                prefs.remove(Keys.LAST_SAF_TREE_URI)
            } else {
                prefs[Keys.LAST_SAF_TREE_URI] = uriString
            }
        }
    }
}
