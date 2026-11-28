package com.droidinspector.feature.system

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.droidinspector.core.components.CupertinoLargeHeader
import com.droidinspector.core.components.GlassCard
import com.droidinspector.core.components.InfoRow
import com.droidinspector.core.components.SectionHeader
import com.droidinspector.core.theme.StatusWarning
import com.droidinspector.core.utils.FormatUtils

/**
 * Module 07 : System Information & Connectivité Réseau.
 * Signature : @Bienvenu
 */
@Composable
fun SystemScreen(
    viewModel: SystemViewModel,
    navController: NavController,
    modifier: Modifier = Modifier
) {
    val state by viewModel.uiState.collectAsState()
    val scrollState = rememberScrollState()
    val s = state.summary
    val sec = state.security
    val net = state.network
    val primary = MaterialTheme.colorScheme.primary

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .verticalScroll(scrollState)
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        CupertinoLargeHeader(
            title = "Système & Réseau",
            subtitle = "OS Android, noyau Linux, sécurité et connectivité",
            onBack = { navController.popBackStack() }
        )

        SectionHeader("Connectivité & Réseau", "État de la liaison active via ConnectivityManager")
        GlassCard {
            Column {
                InfoRow(
                    label = "État",
                    value = if (net.isConnected) "Connecté" else "Hors-ligne",
                    valueColor = if (net.isConnected) primary else StatusWarning
                )
                InfoRow("Transport Actif", net.transportLabel)
                InfoRow("Adresse IP locale", net.ipAddress, monospaceValue = true)
                net.linkSpeedMbps?.let {
                    InfoRow("Vitesse Lien Wi-Fi", "$it Mbps", monospaceValue = true)
                }
                net.frequencyMhz?.let {
                    InfoRow("Bande Wi-Fi", "$it MHz", monospaceValue = true)
                }
                InfoRow("Réseau limité (Metered)", if (net.isMetered) "Oui" else "Non", showDivider = false)
            }
        }

        SectionHeader("Système d'Exploitation & Noyau", "Informations officielles Android & Linux")
        GlassCard {
            Column {
                InfoRow("Version Android", "Android ${s.androidVersion}", valueColor = primary)
                InfoRow("Niveau API", "API ${s.apiLevel}", monospaceValue = true)
                InfoRow("Correctif de Sécurité", s.securityPatch, monospaceValue = true)
                InfoRow("Version du Noyau Linux", s.kernelVersion, monospaceValue = true)
                InfoRow("Runtime Java / ART", "ART ${s.javaVmVersion}", monospaceValue = true)
                InfoRow("Date de compilation", FormatUtils.formatDate(s.buildTimeMillis), monospaceValue = true, showDivider = false)
            }
        }

        SectionHeader("Identification Constructeur & Build", "Propriétés android.os.Build")
        GlassCard {
            Column {
                InfoRow("Fabricant", s.manufacturer)
                InfoRow("Marque", s.brand)
                InfoRow("Modèle", s.model, monospaceValue = true)
                InfoRow("Produit", s.product, monospaceValue = true)
                InfoRow("Carte mère (Board)", s.board, monospaceValue = true)
                InfoRow("Matériel (Hardware)", s.hardware, monospaceValue = true)
                InfoRow("Bootloader", s.bootloader, monospaceValue = true)
                InfoRow("Numéro de Build", s.buildNumber, monospaceValue = true)
                InfoRow("Empreinte (Fingerprint)", s.fingerprint, monospaceValue = true, showDivider = false)
            }
        }

        SectionHeader("Sécurité & Intégrité", "Chiffrement et état de la plateforme")
        GlassCard {
            Column {
                InfoRow("Chiffrement stockage", sec.encryptionStatus, valueColor = primary)
                InfoRow("SELinux", sec.seLinuxMode)
                InfoRow(
                    label = "Indicateurs Root",
                    value = if (sec.rootDetected) "Binaire su détecté" else "Non détecté",
                    valueColor = if (sec.rootDetected) StatusWarning else primary
                )
                InfoRow(
                    label = "Signature Build",
                    value = if (sec.isDebugBuild) "test-keys" else "release-keys",
                    monospaceValue = true,
                    showDivider = false
                )
            }
        }

        Spacer(modifier = Modifier.height(16.dp))
    }
}
