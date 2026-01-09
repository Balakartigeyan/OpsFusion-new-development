// PLC integration stubs (Modbus / OPC UA)

export async function readModbusRegister(_host: string, _addr: number) {
  // placeholder for modbus read
  return { value: 0 }
}

export async function readOpcUaNode(_endpoint: string, _nodeId: string) {
  // placeholder for OPC UA read
  return { value: null }
}
