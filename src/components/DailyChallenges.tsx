import React, { useState } from 'react'
import { Flame, Plus } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { DailyChallenge } from '../types'

export const DailyChallenges: React.FC = () => {
  const { dailyChallenges, addChallenge, completeChallenge } = useAppStore()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    target: 0,
    reward: 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || formData.target <= 0) return

    const challenge: DailyChallenge = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      target: formData.target,
      current: 0,
      reward: formData.reward,
      date: new Date(),
      completed: false,
    }

    addChallenge(challenge)
    setFormData({ title: '', description: '', target: 0, reward: 0 })
    setShowForm(false)
  }

  const todaysChallenges = dailyChallenges.filter(
    (c) =>
      c.date.toDateString() === new Date().toDateString() ||
      !c.completed
  )

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-6 h-6 text-red-500" />
          <h2 className="text-2xl font-bold">🔥 Tägliche Herausforderungen</h2>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Challenge
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg mb-4">
          <input
            type="text"
            placeholder="Challenge Name"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
          />
          <textarea
            placeholder="Beschreibung"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
            rows={2}
          />
          <div className="grid grid-cols-2 gap-3 mb-4">
            <input
              type="number"
              placeholder="Zielwert"
              value={formData.target}
              onChange={(e) => setFormData({ ...formData, target: Number(e.target.value) })}
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Punkte Belohnung"
              value={formData.reward}
              onChange={(e) => setFormData({ ...formData, reward: Number(e.target.value) })}
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-success">
              Challenge erstellen
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Abbrechen
            </button>
          </div>
        </form>
      )}

      {todaysChallenges.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Keine Herausforderungen für heute</p>
      ) : (
        <div className="space-y-3">
          {todaysChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`p-4 rounded-lg border-2 ${
                challenge.completed
                  ? 'bg-green-50 border-green-200'
                  : 'bg-orange-50 border-orange-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{challenge.title}</h3>
                  <p className="text-sm text-gray-600">{challenge.description}</p>
                </div>
                <div className="bg-red-100 text-red-700 font-bold px-3 py-1 rounded-full text-sm">
                  +{challenge.reward} 🔥
                </div>
              </div>

              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-semibold">
                  {challenge.current} / {challenge.target}
                </p>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-3">
                <div
                  className="bg-gradient-to-r from-red-400 to-red-600 h-full transition-all duration-300"
                  style={{
                    width: `${Math.min((challenge.current / challenge.target) * 100, 100)}%`,
                  }}
                ></div>
              </div>

              {!challenge.completed && challenge.current >= challenge.target && (
                <button
                  onClick={() => completeChallenge(challenge.id)}
                  className="btn-success w-full"
                >
                  ✓ Challenge abgeschlossen!
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
