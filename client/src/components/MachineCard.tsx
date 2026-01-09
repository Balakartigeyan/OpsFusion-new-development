import React from 'react'

type Props = {
  name: string
  status?: 'ok' | 'warning' | 'critical'
}

export default function MachineCard({ name, status = 'ok' }: Props) {
  return (
    <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
      <h3>{name}</h3>
      <p>Status: {status}</p>
    </div>
  )
}
