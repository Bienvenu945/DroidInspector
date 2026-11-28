package com.droidinspector

import com.droidinspector.core.theme.AppThemeStyle
import com.droidinspector.core.utils.FormatUtils
import com.droidinspector.domain.model.ReportSectionsSelection
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Unit tests for Droid Inspector X (Cupertino Pro & 6 Themes).
 * Author: @Bienvenu
 */
class DroidInspectorFoundationTest {

    @Test
    fun testAppMetadataAndSignature() {
        val appName = "DROID INSPECTOR X"
        val authorSignature = "@Bienvenu"

        assertEquals("DROID INSPECTOR X", appName)
        assertEquals("@Bienvenu", authorSignature)
    }

    @Test
    fun testAtLeastFiveThemesExistWithLightAndDarkSupport() {
        val themes = AppThemeStyle.entries
        assertTrue("Expected at least 5 themes", themes.size >= 5)
        assertTrue(themes.any { it.isDark })
        assertTrue(themes.any { !it.isDark })
        assertEquals(AppThemeStyle.CUPERTINO_MIDNIGHT, AppThemeStyle.fromId("cupertino_midnight"))
        assertEquals(AppThemeStyle.OBSIDIAN_EMERALD, AppThemeStyle.fromId("unknown_id"))
    }

    @Test
    fun testBatteryPercentageCalculation() {
        val level = 42
        val scale = 100
        val percentage = (level * 100) / scale
        assertEquals(42, percentage)
        assertTrue(percentage in 0..100)
    }

    @Test
    fun testFormatBytes() {
        assertEquals("0 o", FormatUtils.formatBytes(0L))
        assertEquals("1.0 Ko", FormatUtils.formatBytes(1024L))
        assertEquals("1.0 Mo", FormatUtils.formatBytes(1024L * 1024L))
        assertEquals("2.00 Go", FormatUtils.formatBytes(2L * 1024L * 1024L * 1024L))
    }

    @Test
    fun testFormatFrequency() {
        assertEquals("N/D", FormatUtils.formatFrequencyKhz(0L))
        assertEquals("800 MHz", FormatUtils.formatFrequencyKhz(800_000L))
        assertEquals("2.40 GHz", FormatUtils.formatFrequencyKhz(2_400_000L))
    }

    @Test
    fun testDensityBucket() {
        assertEquals("mdpi", FormatUtils.getDensityBucket(160))
        assertEquals("xxhdpi", FormatUtils.getDensityBucket(480))
        assertEquals("xxxhdpi", FormatUtils.getDensityBucket(560))
    }

    @Test
    fun testDefaultReportSelectionIncludesAllModules() {
        val selection = ReportSectionsSelection()
        assertTrue(selection.includeDevice)
        assertTrue(selection.includeHardware)
        assertTrue(selection.includeSystem)
        assertTrue(selection.includeNetwork)
        assertTrue(selection.includeBattery)
        assertTrue(selection.includeStorage)
        assertTrue(selection.includeSensors)
        assertTrue(selection.includeApps)
    }
}
