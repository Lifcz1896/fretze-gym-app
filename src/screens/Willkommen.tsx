import { useState, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { erstelleProfil } from '../data/profil'

export function Willkommen() {
  const [name, setName] = useState('')
  const [speichert, setSpeichert] = useState(false)

  async function absenden(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setSpeichert(true)
    await erstelleProfil(name)
  }

  return (
    <form className="screen screen--voll" onSubmit={absenden}>
      <h1 className="title">Willkommen</h1>
      <p className="label">Deine Daten bleiben nur auf diesem iPhone.</p>
      <TextField
        label="Dein Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="given-name"
        autoCapitalize="words"
        maxLength={40}
        className="screen__abstand"
      />
      <Button type="submit" className="screen__aktion" disabled={!name.trim() || speichert}>
        Los geht's
      </Button>
    </form>
  )
}
