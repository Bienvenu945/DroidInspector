package com.droidinspector.feature.system

import androidx.lifecycle.ViewModel
import com.droidinspector.domain.model.DeviceSummary
import com.droidinspector.domain.model.NetworkInfo
import com.droidinspector.domain.model.SystemSecurityInfo
import com.droidinspector.domain.repository.DeviceRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import javax.inject.Inject

data class SystemUiState(
    val summary: DeviceSummary,
    val security: SystemSecurityInfo,
    val network: NetworkInfo
)

@HiltViewModel
class SystemViewModel @Inject constructor(
    private val repository: DeviceRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        SystemUiState(
            summary = repository.getDeviceSummary(),
            security = repository.getSystemSecurityInfo(),
            network = repository.getNetworkInfo()
        )
    )
    val uiState: StateFlow<SystemUiState> = _uiState.asStateFlow()

    fun refreshNetwork() {
        _uiState.value = _uiState.value.copy(network = repository.getNetworkInfo())
    }
}
