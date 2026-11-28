package com.droidinspector.core.theme

import androidx.compose.ui.graphics.Color

/**
 * 6 thèmes iOS / Cupertino Pro sélectionnables dynamiquement.
 * Signature : @Bienvenu
 */
enum class AppThemeStyle(
    val id: String,
    val displayName: String,
    val subtitle: String,
    val isDark: Boolean,
    val primary: Color,
    val secondary: Color,
    val primaryContainer: Color,
    val background: Color,
    val surface: Color,
    val surfaceCard: Color,
    val outline: Color,
    val textPrimary: Color,
    val textSecondary: Color
) {
    OBSIDIAN_EMERALD(
        id = "obsidian_emerald",
        displayName = "Obsidian Émeraude",
        subtitle = "Noir profond · Verre émeraude",
        isDark = true,
        primary = Color(0xFF10B981),
        secondary = Color(0xFF34D399),
        primaryContainer = Color(0xFF064E3B),
        background = Color(0xFF000000),
        surface = Color(0xFF0B110E),
        surfaceCard = Color(0xFF141E1A),
        outline = Color(0x2E34D399),
        textPrimary = Color(0xFFF8FAFC),
        textSecondary = Color(0xFF94A3B8)
    ),
    CUPERTINO_MIDNIGHT(
        id = "cupertino_midnight",
        displayName = "Cupertino Midnight",
        subtitle = "Bleu système iOS · Sombre",
        isDark = true,
        primary = Color(0xFF0A84FF),
        secondary = Color(0xFF64D2FF),
        primaryContainer = Color(0xFF0A2E5C),
        background = Color(0xFF020611),
        surface = Color(0xFF0A1020),
        surfaceCard = Color(0xFF131C31),
        outline = Color(0x2E64D2FF),
        textPrimary = Color(0xFFF8FAFC),
        textSecondary = Color(0xFF94A3B8)
    ),
    TITANIUM_LIGHT(
        id = "titanium_light",
        displayName = "Titanium Silver",
        subtitle = "Clair Apple HIG · Bleu saphir",
        isDark = false,
        primary = Color(0xFF007AFF),
        secondary = Color(0xFF5E5CE6),
        primaryContainer = Color(0xFFDCEBFF),
        background = Color(0xFFF2F2F7),
        surface = Color(0xFFFFFFFF),
        surfaceCard = Color(0xFFFFFFFF),
        outline = Color(0x1F000000),
        textPrimary = Color(0xFF0F172A),
        textSecondary = Color(0xFF636366)
    ),
    PRO_AMBER_GOLD(
        id = "pro_amber_gold",
        displayName = "Desert Titanium",
        subtitle = "Titane or · Contraste studio",
        isDark = true,
        primary = Color(0xFFFFB340),
        secondary = Color(0xFFFFD60A),
        primaryContainer = Color(0xFF4A320A),
        background = Color(0xFF090705),
        surface = Color(0xFF14110D),
        surfaceCard = Color(0xFF1E1913),
        outline = Color(0x2EFFB340),
        textPrimary = Color(0xFFFAF7F2),
        textSecondary = Color(0xFFA89F91)
    ),
    CYBER_CRIMSON(
        id = "cyber_crimson",
        displayName = "Crimson Pro",
        subtitle = "Carbone · Rubis iOS",
        isDark = true,
        primary = Color(0xFFFF375F),
        secondary = Color(0xFFFF6482),
        primaryContainer = Color(0xFF541022),
        background = Color(0xFF080406),
        surface = Color(0xFF140B0F),
        surfaceCard = Color(0xFF1E1117),
        outline = Color(0x2EFF375F),
        textPrimary = Color(0xFFFCF7F8),
        textSecondary = Color(0xFFA38F96)
    ),
    ULTRAVIOLET_PRO(
        id = "ultraviolet_pro",
        displayName = "Ultraviolet Studio",
        subtitle = "Espace profond · Pourpre néon",
        isDark = true,
        primary = Color(0xFFBF5AF2),
        secondary = Color(0xFFDA8FFF),
        primaryContainer = Color(0xFF3E1859),
        background = Color(0xFF06040D),
        surface = Color(0xFF100C1C),
        surfaceCard = Color(0xFF19142B),
        outline = Color(0x2EBF5AF2),
        textPrimary = Color(0xFFF9F7FF),
        textSecondary = Color(0xFF9C94B8)
    );

    companion object {
        fun fromId(id: String?): AppThemeStyle {
            return entries.firstOrNull { it.id == id } ?: OBSIDIAN_EMERALD
        }
    }
}

// Legacy/semantic color constants used for fixed status indicators & fallbacks
val EmeraldPrimary = Color(0xFF10B981)
val EmeraldLight = Color(0xFF34D399)
val EmeraldDark = Color(0xFF059669)
val EmeraldDeep = Color(0xFF064E3B)

val StatusSuccess = Color(0xFF30D158)
val StatusWarning = Color(0xFFFF9F0A)
val StatusDanger = Color(0xFFFF453A)
val StatusInfo = Color(0xFF64D2FF)
