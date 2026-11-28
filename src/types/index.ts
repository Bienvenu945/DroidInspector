export type ScreenId =
  | 'dashboard'
  | 'hardware'
  | 'battery'
  | 'sensors'
  | 'applications'
  | 'storage'
  | 'system'
  | 'reports'
  | 'about';

export interface DeviceData {
  name: string;
  model: string;
  manufacturer: string;
  androidVersion: string;
  apiLevel: number;
  securityPatch: string;
  buildNumber: string;
  kernelVersion: string;
  cpuArchitecture: string;
  cpuCores: number;
  cpuClockSpeed: string;
  gpuVendor: string;
  gpuRenderer: string;
  ramTotalGb: number;
  ramUsedGb: number;
  storageTotalGb: number;
  storageUsedGb: number;
  screenWidth: number;
  screenHeight: number;
  screenDensityDpi: number;
  screenRefreshRateHz: number;
  batteryLevel: number;
  batteryIsCharging: boolean;
  batterySource: string;
  batteryHealth: string;
  batteryTempC: number;
  batteryVoltageMv: number;
  batteryTech: string;
  batteryCapacityMah: number;
}

export interface SensorItem {
  id: string;
  name: string;
  type: string;
  vendor: string;
  values: number[];
  unit: string;
  maxRange: string;
  powerMa: string;
}

export interface AppPackageItem {
  name: string;
  packageName: string;
  version: string;
  isSystem: boolean;
  sizeMb: number;
  targetSdk: number;
  permissions: string[];
}
