package com.droidinspector.feature.sensors

import android.hardware.Sensor
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.droidinspector.domain.model.SensorInfo
import com.droidinspector.domain.repository.DeviceRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.emptyFlow
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.stateIn
import javax.inject.Inject

data class SensorLabStaticState(
    val sensors: List<SensorInfo> = emptyList(),
    val selectedSensorType: Int? = null,
    val hasAccelerometer: Boolean = false,
    val missingCoreSensors: List<String> = emptyList()
)

@HiltViewModel
class SensorLabViewModel @Inject constructor(
    private val repository: DeviceRepository
) : ViewModel() {

    private val _staticState = MutableStateFlow(SensorLabStaticState())
    val staticState: StateFlow<SensorLabStaticState> = _staticState.asStateFlow()

    private val _selectedSensorType = MutableStateFlow<Int?>(null)

    val accelerometerValues: StateFlow<List<Float>> = _staticState
        .flatMapLatest { state ->
            if (state.hasAccelerometer) {
                repository.getSensorUpdates(Sensor.TYPE_ACCELEROMETER)
            } else {
                emptyFlow()
            }
        }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    val selectedSensorValues: StateFlow<List<Float>> = _selectedSensorType
        .flatMapLatest { sensorType ->
            if (sensorType != null) {
                repository.getSensorUpdates(sensorType)
            } else {
                emptyFlow()
            }
        }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    init {
        loadSensors()
    }

    private fun loadSensors() {
        val available = repository.getAvailableSensors()
        val hasAccel = available.any { it.type == Sensor.TYPE_ACCELEROMETER }

        val expectedCore = listOf(
            Sensor.TYPE_ACCELEROMETER to "Accéléromètre",
            Sensor.TYPE_GYROSCOPE to "Gyroscope",
            Sensor.TYPE_MAGNETIC_FIELD to "Magnétomètre",
            Sensor.TYPE_LIGHT to "Capteur de luminosité",
            Sensor.TYPE_PROXIMITY to "Capteur de proximité",
            Sensor.TYPE_PRESSURE to "Baromètre"
        )
        val missing = expectedCore
            .filter { (type, _) -> available.none { it.type == type } }
            .map { it.second }

        val initialSelected = available.firstOrNull()?.type
        _selectedSensorType.value = initialSelected
        _staticState.value = SensorLabStaticState(
            sensors = available,
            selectedSensorType = initialSelected,
            hasAccelerometer = hasAccel,
            missingCoreSensors = missing
        )
    }

    fun selectSensor(sensorType: Int) {
        if (_selectedSensorType.value == sensorType) return
        _selectedSensorType.value = sensorType
        _staticState.value = _staticState.value.copy(selectedSensorType = sensorType)
    }
}
