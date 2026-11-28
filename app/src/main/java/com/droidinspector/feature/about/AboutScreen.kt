package com.droidinspector.feature.about

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.Palette
import androidx.compose.material.icons.rounded.Security
import androidx.compose.material.icons.rounded.Verified
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.droidinspector.core.components.CupertinoLargeHeader
import com.droidinspector.core.components.CupertinoSegmentedControl
import com.droidinspector.core.components.GlassCard
import com.droidinspector.core.components.InfoRow
import com.droidinspector.core.components.SectionHeader
import com.droidinspector.core.theme.AppThemeStyle

/**
 * Écran À propos, Studio de 6 Thèmes iOS & Paramètres.
 * Signature officielle : @Bienvenu
 */
@Composable
fun AboutScreen(
    viewModel: AboutViewModel,
    navController: NavController,
    modifier: Modifier = Modifier
) {
    val selectedTheme by viewModel.selectedTheme.collectAsState()
    val refreshInterval by viewModel.refreshIntervalMs.collectAsState()
    val scrollState = rememberScrollState()
    val primary = MaterialTheme.colorScheme.primary

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .verticalScroll(scrollState)
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        CupertinoLargeHeader(
            title = "Réglages & À propos",
            subtitle = "Thèmes Cupertino Pro · Préférences locales",
            onBack = { navController.popBackStack() }
        )

        // Carte Signature Officielle
        GlassCard(contentPadding = 22.dp) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Box(
                    modifier = Modifier
                        .size(56.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .background(
                            Brush.linearGradient(
                                listOf(primary.copy(alpha = 0.25f), MaterialTheme.colorScheme.secondary.copy(alpha = 0.12f))
                            )
                        )
                        .border(0.8.dp, primary.copy(alpha = 0.45f), RoundedCornerShape(16.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Verified,
                        contentDescription = null,
                        tint = primary,
                        modifier = Modifier.size(30.dp)
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                Text(
                    text = "DROID INSPECTOR X",
                    fontSize = 21.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = MaterialTheme.colorScheme.onSurface,
                    letterSpacing = 0.8.sp
                )
                Text(
                    text = "Cupertino Glass System Diagnostics",
                    fontSize = 13.sp,
                    color = primary,
                    fontWeight = FontWeight.Medium
                )
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = "Developed by @Bienvenu",
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Spacer(modifier = Modifier.height(3.dp))
                Text(
                    text = "v1.1.0 · com.droidinspector.app",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        // Galerie des 6 Thèmes
        SectionHeader(
            title = "Apparence · 6 Thèmes iOS",
            subtitle = "Changement instantané et sauvegardé sur l'appareil"
        )

        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            AppThemeStyle.entries.chunked(2).forEach { pair ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    pair.forEach { theme ->
                        ThemeOptionCard(
                            theme = theme,
                            isSelected = theme == selectedTheme,
                            onClick = { viewModel.selectTheme(theme) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                    if (pair.size == 1) {
                        Spacer(modifier = Modifier.weight(1f))
                    }
                }
            }
        }

        // Fréquence d'actualisation via Segmented Control iOS
        SectionHeader(
            title = "Fréquence de Télémétrie",
            subtitle = "Intervalle de rafraîchissement des métriques RAM & Stockage"
        )

        GlassCard {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Rounded.Palette,
                        contentDescription = null,
                        tint = primary,
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "Cadence du tableau de bord",
                        fontSize = 14.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                }

                CupertinoSegmentedControl(
                    items = listOf(1000L, 2000L, 5000L),
                    selectedItem = refreshInterval,
                    itemLabel = { ms -> "${ms / 1000}s" },
                    onItemSelected = viewModel::setRefreshInterval
                )
            }
        }

        SectionHeader("Confidentialité & Transparence", "Aucune transmission de données")

        GlassCard {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Rounded.Security,
                        contentDescription = null,
                        tint = primary,
                        modifier = Modifier.size(18.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "100% Local & Hors-Ligne",
                        fontWeight = FontWeight.SemiBold,
                        fontSize = 14.sp,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                }
                Text(
                    text = "Toutes les inspections matérielles, mesures de capteurs, historiques Room, inventaires d'applications et exports PDF/JSON sont exécutés exclusivement sur votre smartphone.",
                    fontSize = 12.5.sp,
                    lineHeight = 18.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        SectionHeader("Architecture & Crédits", "Pile technologique Android")
        GlassCard {
            Column {
                InfoRow("Langage", "Kotlin 2.0.21")
                InfoRow("Design System", "Cupertino Glass (6 thèmes)")
                InfoRow("Architecture", "MVVM Clean + Hilt 2.52")
                InfoRow("Persistance", "Room 2.6.1 & DataStore")
                InfoRow("CI / CD", "GitHub Actions (APK & Release)")
                InfoRow("Auteur Officiel", "@Bienvenu", valueColor = primary, showDivider = false)
            }
        }

        Spacer(modifier = Modifier.height(16.dp))
    }
}

@Composable
private fun ThemeOptionCard(
    theme: AppThemeStyle,
    isSelected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    GlassCard(
        modifier = modifier.clickable(onClick = onClick),
        borderColor = if (isSelected) theme.primary else MaterialTheme.colorScheme.outline,
        borderWidth = if (isSelected) 1.5.dp else 0.6.dp,
        contentPadding = 12.dp
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                    Box(
                        modifier = Modifier
                            .size(18.dp)
                            .clip(CircleShape)
                            .background(theme.background)
                            .border(1.dp, theme.outline, CircleShape)
                    )
                    Box(
                        modifier = Modifier
                            .size(18.dp)
                            .clip(CircleShape)
                            .background(
                                Brush.linearGradient(listOf(theme.primary, theme.secondary))
                            )
                    )
                }

                if (isSelected) {
                    Box(
                        modifier = Modifier
                            .size(20.dp)
                            .clip(CircleShape)
                            .background(theme.primary),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Check,
                            contentDescription = "Actif",
                            tint = if (theme.isDark) androidx.compose.ui.graphics.Color.Black else androidx.compose.ui.graphics.Color.White,
                            modifier = Modifier.size(13.dp)
                        )
                    }
                }
            }

            Column {
                Text(
                    text = theme.displayName,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = theme.subtitle,
                    fontSize = 10.5.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}
