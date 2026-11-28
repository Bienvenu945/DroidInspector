package com.droidinspector.feature.dashboard

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.droidinspector.core.theme.AppThemeStyle
import com.droidinspector.core.utils.FormatUtils
import com.droidinspector.data.local.PreferencesRepository
import com.droidinspector.data.local.db.DiagnosticDao
import com.droidinspector.data.local.db.DiagnosticSnapshotEntity
import com.droidinspector.domain.repository.DeviceRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

/**
 * État de l'écran Dashboard principal.
 * Optimisé : données statiques chargées une seule fois, rafraîchissement dynamique ciblé
 * et enregistrement périodique dans Room.
 * Signature : @Bienvenu
 */
data class DashboardUiState(
    val isLoaded: Boolean = false,
    val isForegroundActive: Boolean = true,
    val deviceName: String = "",
    val manufacturer: String = "",
    val model: String = "",
    val androidVersion: String = "",
    val apiLevel: Int = 0,
    val buildNumber: String = "",
    val cpuArchitecture: String = "",
    val cpuCoreCount: Int = 0,
    val screenResolution: String = "",
    val screenRefreshRateHz: Float = 60f,
    val sensorsCount: Int = 0,
    val ramUsedFormatted: String = "0.0 Go",
    val ramTotalFormatted: String = "0.0 Go",
    val ramUsagePercentage: Float = 0f,
    val storageUsedFormatted: String = "0.0 Go",
    val storageTotalFormatted: String = "0.0 Go",
    val storageUsagePercentage: Float = 0f,
    val batteryLevel: Int = 0,
    val isCharging: Boolean = false,
    val batteryStatusText: String = "",
    val batteryTemperature: Float = 0f,
    val batteryVoltageMv: Int = 0,
    val networkTransport: String = "Analyse...",
    val networkConnected: Boolean = false,
    val networkIp: String = "--"
)

@HiltViewModel
class DashboardViewModel @Inject constructor(
    private val repository: DeviceRepository,
    private val preferencesRepository: PreferencesRepository,
    private val diagnosticDao: DiagnosticDao
) : ViewModel() {

    private val _uiState = MutableStateFlow(DashboardUiState())
    val uiState: StateFlow<DashboardUiState> = _uiState.asStateFlow()

    val selectedTheme: StateFlow<AppThemeStyle> = preferencesRepository.selectedTheme
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), AppThemeStyle.OBSIDIAN_EMERALD)

    private var lastRoomLogMillis = 0L
    private val isActiveFlow = MutableStateFlow(true)

    init {
        loadStaticMetadata()
        observeBatteryStream()
        startSmartPolling()
    }

    fun setScreenVisible(visible: Boolean) {
        isActiveFlow.value = visible
    }

    fun selectTheme(theme: AppThemeStyle) {
        viewModelScope.launch {
            preferencesRepository.setTheme(theme)
        }
    }

    private fun loadStaticMetadata() {
        runCatching {
            val summary = repository.getDeviceSummary()
            val sensors = repository.getAvailableSensors()
            val initialBattery = repository.getCurrentBatterySnapshot()
            _uiState.value = _uiState.value.copy(
                deviceName = summary.deviceName,
                manufacturer = summary.manufacturer,
                model = summary.model,
                androidVersion = summary.androidVersion,
                apiLevel = summary.apiLevel,
                buildNumber = summary.buildNumber,
                sensorsCount = sensors.size,
                batteryLevel = initialBattery.percentage,
                isCharging = initialBattery.isCharging,
                batteryStatusText = initialBattery.statusLabel,
                batteryTemperature = initialBattery.temperatureCelsius,
                batteryVoltageMv = initialBattery.voltageMilliVolts
            )
        }
    }

    private fun observeBatteryStream() {
        viewModelScope.launch {
            runCatching {
                repository.getBatteryInfo().collect { battery ->
                    _uiState.value = _uiState.value.copy(
                        batteryLevel = battery.percentage,
                        isCharging = battery.isCharging,
                        batteryStatusText = battery.statusLabel,
                        batteryTemperature = battery.temperatureCelsius,
                        batteryVoltageMv = battery.voltageMilliVolts
                    )
                }
            }
        }
    }

    private fun startSmartPolling() {
        viewModelScope.launch {
            isActiveFlow.flatMapLatest { active ->
                if (!active) {
                    flow { /* pause when off-screen */ }
                } else {
                    preferencesRepository.refreshIntervalMs.flatMapLatest { intervalMs ->
                        val safeInterval = intervalMs.coerceIn(1000L, 10000L)
                        flow {
                            while (true) {
                                emit(Unit)
                                delay(safeInterval)
                            }
                        }
                    }
                }
            }.collect {
                refreshDynamicMetrics()
            }
        }
    }

    fun refreshNow() {
        viewModelScope.launch {
            refreshDynamicMetrics()
        }
    }

    private suspend fun refreshDynamicMetrics() {
        runCatching {
            val hardware = repository.getHardwareInfo()
            val storage = repository.getStorageInfo()
            val network = repository.getNetworkInfo()

            val ramUsed = (hardware.ramTotalBytes - hardware.ramAvailableBytes).coerceAtLeast(0L)
            val ramPct = if (hardware.ramTotalBytes > 0L) {
                ((ramUsed.toDouble() / hardware.ramTotalBytes.toDouble()) * 100).toFloat().coerceIn(0f, 100f)
            } else 0f

            val storagePct = if (storage.totalBytes > 0L) {
                ((storage.usedBytes.toDouble() / storage.totalBytes.toDouble()) * 100).toFloat().coerceIn(0f, 100f)
            } else 0f

            val current = _uiState.value
            _uiState.value = current.copy(
                isLoaded = true,
                cpuArchitecture = hardware.cpuArchitecture,
                cpuCoreCount = hardware.coreCount,
                screenResolution = hardware.screenResolution,
                screenRefreshRateHz = hardware.screenRefreshRateHz,
                ramUsedFormatted = FormatUtils.formatGigabytesShort(ramUsed),
                ramTotalFormatted = FormatUtils.formatGigabytesShort(hardware.ramTotalBytes),
                ramUsagePercentage = ramPct,
                storageUsedFormatted = FormatUtils.formatGigabytesShort(storage.usedBytes),
                storageTotalFormatted = FormatUtils.formatGigabytesShort(storage.totalBytes),
                storageUsagePercentage = storagePct,
                networkTransport = network.transportLabel,
                networkConnected = network.isConnected,
                networkIp = network.ipAddress
            )

            val now = System.currentTimeMillis()
            if (now - lastRoomLogMillis >= 30_000L) {
                lastRoomLogMillis = now
                runCatching {
                    diagnosticDao.insert(
                        DiagnosticSnapshotEntity(
                            timestampMillis = now,
                            batteryPercentage = current.batteryLevel,
                            batteryTempCelsius = current.batteryTemperature,
                            ramUsagePercentage = ramPct
                        )
                    )
                    diagnosticDao.pruneOld(60)
                }
            }
        }
    }
}
