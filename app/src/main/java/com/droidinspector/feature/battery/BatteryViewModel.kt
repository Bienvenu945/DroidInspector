package com.droidinspector.feature.battery

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.droidinspector.data.local.db.DiagnosticDao
import com.droidinspector.domain.model.BatteryInfo
import com.droidinspector.domain.repository.DeviceRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

data class BatteryUiState(
    val isLoading: Boolean = true,
    val batteryInfo: BatteryInfo? = null,
    val recentTempHistory: List<Float> = emptyList(),
    val recentLevelHistory: List<Float> = emptyList()
)

@HiltViewModel
class BatteryViewModel @Inject constructor(
    private val repository: DeviceRepository,
    private val diagnosticDao: DiagnosticDao
) : ViewModel() {

    private val _uiState = MutableStateFlow(BatteryUiState())
    val uiState: StateFlow<BatteryUiState> = _uiState.asStateFlow()

    init {
        observeBattery()
        observeHistory()
    }

    private fun observeBattery() {
        viewModelScope.launch {
            runCatching {
                repository.getBatteryInfo().collect { info ->
                    _uiState.value = _uiState.value.copy(
                        isLoading = false,
                        batteryInfo = info
                    )
                }
            }.onFailure {
                _uiState.value = _uiState.value.copy(isLoading = false)
            }
        }
    }

    private fun observeHistory() {
        viewModelScope.launch {
            runCatching {
                diagnosticDao.observeRecent(24).collect { snapshots ->
                    val chronological = snapshots.reversed()
                    _uiState.value = _uiState.value.copy(
                        recentTempHistory = chronological.map { it.batteryTempCelsius },
                        recentLevelHistory = chronological.map { it.batteryPercentage.toFloat() }
                    )
                }
            }
        }
    }
}
