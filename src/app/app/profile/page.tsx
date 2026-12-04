'use client'

import { Check, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { Avatar } from '../../../components/Avatar'
import { Button } from '../../../components/Button'
import { FormError, TextField } from '../../../components/Field'
import { ThemeToggle } from '../../../components/ThemeToggle'
import { cx } from '../../../lib/cx'
import { memberStreak } from '../../../lib/selectors'
import { useStore } from '../../../lib/store'
import { AVATAR_COLORS, AVATAR_EMOJI } from '../../../lib/types'

export default function ProfilePage() {
  const { data, currentUser, updateProfile, changePassword, signOut, ready } = useStore()
  const router = useRouter()

  const [nickname, setNickname] = useState('')
  const [emoji, setEmoji] = useState(AVATAR_EMOJI[0])
  const [color, setColor] = useState(AVATAR_COLORS[0])
  const [profileMessage, setProfileMessage] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null)
  const [passwordSaved, setPasswordSaved] = useState(false)

  useEffect(() => {
    if (!currentUser) return
    setNickname(currentUser.nickname)
    setEmoji(currentUser.avatar.emoji)
    setColor(currentUser.avatar.color)
  }, [currentUser])

  if (!ready || !currentUser) return null

  const streak = memberStreak(data, currentUser.id)

  function onSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setProfileMessage(null)
    setSaved(false)
    const result = updateProfile({ nickname, avatar: { emoji, color } })
    if (!result.ok) {
      setProfileMessage(result.error)
      return
    }
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  async function onChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordMessage(null)
    setPasswordSaved(false)
    if (next !== confirm) {
      setPasswordMessage('The new passwords do not match.')
      return
    }
    const result = await changePassword({ current, next })
    if (!result.ok) {
      setPasswordMessage(result.error)
      return
    }
    setCurrent('')
    setNext('')
    setConfirm('')
    setPasswordSaved(true)
    window.setTimeout(() => setPasswordSaved(false), 2400)
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em]">Profile</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          How your club sees you, and the account behind it.
        </p>
      </header>

      <section className="depth relative rounded-card bg-surface p-5">
        <div className="flex items-center gap-4">
          <Avatar avatar={{ emoji, color }} size="xl" />
          <div>
            <p className="text-[16px] font-medium">{nickname || currentUser.name}</p>
            <p className="text-[12.5px] text-faint">
              {currentUser.email} · {streak} day streak
            </p>
          </div>
        </div>

        <form onSubmit={onSaveProfile} className="mt-5 space-y-4">
          <TextField
            label="Nickname"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            maxLength={18}
            hint="Shown on every check-in and reply."
          />

          <div>
            <p className="mb-1.5 text-[13px] font-medium text-muted">Avatar</p>
            <div className="grid grid-cols-8 gap-1.5">
              {AVATAR_EMOJI.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setEmoji(option)}
                  aria-pressed={emoji === option}
                  aria-label={`Avatar ${option}`}
                  className={cx(
                    'grid aspect-square place-items-center rounded-[10px] text-[17px] transition-colors',
                    emoji === option ? 'bg-accent/15 ring-1 ring-inset ring-accent' : 'bg-surface-2 hover:bg-raised',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              {AVATAR_COLORS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setColor(option)}
                  aria-pressed={color === option}
                  aria-label={`Colour ${option}`}
                  className={cx(
                    'round size-7 rounded-full transition-transform',
                    color === option ? 'scale-110 ring-2 ring-fg ring-offset-2 ring-offset-surface' : 'opacity-80 hover:opacity-100',
                  )}
                  style={{ backgroundColor: option }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" className="h-10">
              Save profile
            </Button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-[13px] text-accent">
                <Check className="size-3.5" />
                Saved
              </span>
            )}
          </div>
          <FormError>{profileMessage}</FormError>
        </form>
      </section>

      <section className="depth relative rounded-card bg-surface p-5">
        <h2 className="text-[15px] font-medium">Appearance</h2>
        <p className="mt-1 text-[13px] text-muted">Light, dark, or follow your system.</p>
        <div className="mt-3 max-w-xs">
          <ThemeToggle />
        </div>
      </section>

      <section className="depth relative rounded-card bg-surface p-5">
        <h2 className="text-[15px] font-medium">Account</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[12px] text-faint">Name</p>
            <p className="text-[14px]">{currentUser.name}</p>
          </div>
          <div>
            <p className="text-[12px] text-faint">Email</p>
            <p className="truncate text-[14px]">{currentUser.email}</p>
          </div>
        </div>

        <h3 className="mt-5 text-[14px] font-medium">Change password</h3>
        <form onSubmit={onChangePassword} className="mt-2 grid gap-3 sm:grid-cols-2">
          <TextField
            label="Current password"
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
            required
            className="sm:col-span-2"
          />
          <TextField
            label="New password"
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(event) => setNext(event.target.value)}
            minLength={8}
            required
            hint="At least 8 characters."
          />
          <TextField
            label="Repeat new password"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            minLength={8}
            required
          />
          <div className="flex items-center gap-3 sm:col-span-2">
            <Button type="submit" variant="secondary" className="h-10">
              Update password
            </Button>
            {passwordSaved && (
              <span className="inline-flex items-center gap-1 text-[13px] text-accent">
                <Check className="size-3.5" />
                Password changed
              </span>
            )}
          </div>
          <div className="sm:col-span-2">
            <FormError>{passwordMessage}</FormError>
          </div>
        </form>
      </section>

      <section className="flex items-center justify-between rounded-card bg-surface p-4 ring-1 ring-inset ring-line">
        <div>
          <p className="text-[14px] font-medium">Sign out</p>
          <p className="text-[12.5px] text-faint">Your club keeps reading while you are away.</p>
        </div>
        <Button
          variant="secondary"
          className="h-10"
          onClick={() => {
            signOut()
            router.push('/')
          }}
        >
          <LogOut />
          Sign out
        </Button>
      </section>
    </div>
  )
}
