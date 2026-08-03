class SimpleSensorApiWrapper extends IcueWidgetApiWrapper {
	getSensorValue(id) { return this.request(this.plugin.getSensorValue, id); }
	getSensorUnits(id) { return this.request(this.plugin.getSensorUnits, id); }
	getSensorName(id) { return this.request(this.plugin.getSensorName, id); }
	getSensorDeviceName(id) { return this.request(this.plugin.getSensorDeviceName, id); }
	getSensorType(id) { return this.request(this.plugin.getSensorType, id); }
	getSensorKind(id) { return this.request(this.plugin.getSensorKind, id); }
	getAllSensorIds() { return this.request(this.plugin.getAllSensorIds); }
	sensorIsConnected(id) { return this.request(this.plugin.sensorIsConnected, id); }
}
