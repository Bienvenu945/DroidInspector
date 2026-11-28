package com.droidinspector.feature.applications

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Apps
import androidx.compose.material.icons.rounded.Sort
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.droidinspector.core.components.CupertinoLargeHeader
import com.droidinspector.core.components.CupertinoSearchField
import com.droidinspector.core.components.CupertinoSegmentedControl
import com.droidinspector.core.components.CupertinoSheetGrabber
import com.droidinspector.core.components.GlassCard
import com.droidinspector.core.components.InfoRow
import com.droidinspector.core.utils.FormatUtils
import com.droidinspector.domain.model.AppPackageInfo

/**
 * Module 05 : App Manager Cupertino Pro.
 * Signature : @Bienvenu
 */
@Composable
fun AppManagerScreen(
    viewModel: AppManagerViewModel,
    navController: NavController,
    modifier: Modifier = Modifier
) {
    val state by viewModel.uiState.collectAsState()
    var showSortMenu by remember { mutableStateOf(false) }
    val primary = MaterialTheme.colorScheme.primary

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(horizontal = 16.dp)
    ) {
        CupertinoLargeHeader(
            title = "App Manager",
            subtitle = "${state.filteredApps.size} applications accessibles",
            onBack = { navController.popBackStack() },
            trailing = {
                Box {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(CircleShape)
                            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.85f))
                            .border(0.6.dp, MaterialTheme.colorScheme.outline, CircleShape)
                            .clickable { showSortMenu = true },
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Sort,
                            contentDescription = "Trier",
                            tint = primary,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                    DropdownMenu(
                        expanded = showSortMenu,
                        onDismissRequest = { showSortMenu = false }
                    ) {
                        AppSortOrder.entries.forEach { order ->
                            DropdownMenuItem(
                                text = {
                                    Text(
                                        text = order.label,
                                        color = if (state.sortOrder == order) primary else MaterialTheme.colorScheme.onSurface
                                    )
                                },
                                onClick = {
                                    viewModel.onSortOrderChange(order)
                                    showSortMenu = false
                                }
                            )
                        }
                    }
                }
            }
        )

        Spacer(modifier = Modifier.height(8.dp))

        CupertinoSearchField(
            value = state.searchQuery,
            onValueChange = viewModel::onSearchQueryChange,
            placeholder = "Rechercher par nom ou package..."
        )

        Spacer(modifier = Modifier.height(10.dp))

        CupertinoSegmentedControl(
            items = AppFilter.entries,
            selectedItem = state.filter,
            itemLabel = { it.label },
            onItemSelected = viewModel::onFilterChange
        )

        Spacer(modifier = Modifier.height(10.dp))

        if (state.isLoading) {
            Box(
                modifier = Modifier.fillMaxSize(),
                contentAlignment = Alignment.Center
            ) {
                CircularProgressIndicator(color = primary)
            }
        } else if (state.filteredApps.isEmpty()) {
            Box(
                modifier = Modifier.fillMaxSize(),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "Aucune application ne correspond à cette recherche.",
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        } else {
            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                contentPadding = PaddingValues(bottom = 24.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(state.filteredApps, key = { it.packageName }) { app ->
                    AppItemCard(app = app, onClick = { viewModel.selectApp(app) })
                }
            }
        }
    }

    state.selectedApp?.let { app ->
        ModalBottomSheet(
            onDismissRequest = { viewModel.selectApp(null) },
            containerColor = MaterialTheme.colorScheme.surface,
            dragHandle = { CupertinoSheetGrabber() }
        ) {
            AppDetailsSheet(app = app, onClose = { viewModel.selectApp(null) })
        }
    }
}

@Composable
private fun AppItemCard(
    app: AppPackageInfo,
    onClick: () -> Unit
) {
    val primary = MaterialTheme.colorScheme.primary
    GlassCard(
        modifier = Modifier.clickable(onClick = onClick),
        contentPadding = 12.dp
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (app.iconBitmap != null) {
                Image(
                    bitmap = app.iconBitmap.asImageBitmap(),
                    contentDescription = app.appName,
                    modifier = Modifier
                        .size(42.dp)
                        .clip(RoundedCornerShape(11.dp))
                )
            } else {
                Box(
                    modifier = Modifier
                        .size(42.dp)
                        .clip(RoundedCornerShape(11.dp))
                        .background(primary.copy(alpha = 0.15f)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.Rounded.Apps, contentDescription = null, tint = primary)
                }
            }

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = app.appName,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = app.packageName,
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "v${app.versionName} · ${if (app.isSystemApp) "Système" else "Utilisateur"}",
                    fontSize = 11.sp,
                    color = if (app.isSystemApp) MaterialTheme.colorScheme.onSurfaceVariant else primary
                )
            }

            Text(
                text = if (app.apkSizeBytes > 0L) FormatUtils.formatBytes(app.apkSizeBytes) else "--",
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurface
            )
        }
    }
}

@Composable
private fun AppDetailsSheet(
    app: AppPackageInfo,
    onClose: () -> Unit
) {
    val primary = MaterialTheme.colorScheme.primary
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = app.appName,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurface,
                modifier = Modifier.weight(1f)
            )
            TextButton(onClick = onClose) {
                Text("Fermer", color = primary, fontWeight = FontWeight.SemiBold)
            }
        }

        Text(
            text = app.packageName,
            fontSize = 12.sp,
            fontFamily = FontFamily.Monospace,
            color = primary
        )

        Spacer(modifier = Modifier.height(14.dp))

        InfoRow("Version", "${app.versionName} (${app.versionCode})", monospaceValue = true)
        InfoRow("Type", if (app.isSystemApp) "Application système" else "Application utilisateur")
        InfoRow("Taille APK", if (app.apkSizeBytes > 0L) FormatUtils.formatBytes(app.apkSizeBytes) else "Non mesurable", monospaceValue = true)
        InfoRow("SDK Cible / Min", "API ${app.targetSdkVersion} / API ${app.minSdkVersion}", monospaceValue = true)
        InfoRow("Première installation", FormatUtils.formatDate(app.firstInstallTime), monospaceValue = true)
        InfoRow("Dernière mise à jour", FormatUtils.formatDate(app.lastUpdateTime), monospaceValue = true, showDivider = false)

        Spacer(modifier = Modifier.height(14.dp))

        Text(
            text = "Permissions déclarées (${app.requestedPermissions.size})",
            fontSize = 14.sp,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onSurface
        )

        Spacer(modifier = Modifier.height(8.dp))

        if (app.requestedPermissions.isEmpty()) {
            Text(
                text = "Aucune permission déclarée ou inaccessible.",
                fontSize = 12.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        } else {
            app.requestedPermissions.forEach { perm ->
                Text(
                    text = "• $perm",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(vertical = 2.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(24.dp))
    }
}
