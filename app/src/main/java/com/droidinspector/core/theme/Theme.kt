package com.droidinspector.core.theme

import android.app.Activity
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

/**
 * Thème dynamique Droid Inspector X supportant 6 palettes iOS / Cupertino.
 * Conforme API 35 (edgeToEdge sans propriétés dépréciées statusBarColor).
 * Signature : @Bienvenu
 */
@Composable
fun DroidInspectorTheme(
    themeStyle: AppThemeStyle = AppThemeStyle.OBSIDIAN_EMERALD,
    content: @Composable () -> Unit
) {
    val colorScheme = if (themeStyle.isDark) {
        darkColorScheme(
            primary = themeStyle.primary,
            onPrimary = Color.Black,
            primaryContainer = themeStyle.primaryContainer,
            onPrimaryContainer = themeStyle.secondary,
            secondary = themeStyle.secondary,
            onSecondary = Color.Black,
            background = themeStyle.background,
            onBackground = themeStyle.textPrimary,
            surface = themeStyle.surface,
            onSurface = themeStyle.textPrimary,
            surfaceVariant = themeStyle.surfaceCard,
            onSurfaceVariant = themeStyle.textSecondary,
            outline = themeStyle.outline
        )
    } else {
        lightColorScheme(
            primary = themeStyle.primary,
            onPrimary = Color.White,
            primaryContainer = themeStyle.primaryContainer,
            onPrimaryContainer = themeStyle.textPrimary,
            secondary = themeStyle.secondary,
            onSecondary = Color.White,
            background = themeStyle.background,
            onBackground = themeStyle.textPrimary,
            surface = themeStyle.surface,
            onSurface = themeStyle.textPrimary,
            surfaceVariant = themeStyle.surfaceCard,
            onSurfaceVariant = themeStyle.textSecondary,
            outline = themeStyle.outline
        )
    }

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as? Activity)?.window
            if (window != null) {
                WindowCompat.getInsetsController(window, view).apply {
                    isAppearanceLightStatusBars = !themeStyle.isDark
                    isAppearanceLightNavigationBars = !themeStyle.isDark
                }
            }
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
