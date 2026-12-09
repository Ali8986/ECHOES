import { useState } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { DIALOGUE } from '../data/storyData'
import { useGame } from '../state/GameContext'

export default function DialoguePanel({ character }) {
  const { state, dispatch } = useGame()
  const [selected, setSelected] = useState(null)
  const data = DIALOGUE[character]
  const asked = state.dialogueProgress[character] || []

  const talk = (question) => {
    dispatch({ type: 'TALK', character, question: question.id, choice: question.id })
    setSelected(question)
  }

  return (
    <div className="dialogue-panel">
      <header><MessageCircle size={20}/><div><small>CONVERSATION</small><h3>{data.name}</h3><span>{data.role}</span></div></header>
      <div className="dialogue-options">
        {data.questions.map((question) => {
          const unlocked = question.requires.every((clue) => state.discoveredClues.includes(clue))
          return (
            <button key={question.id} type="button" disabled={!unlocked} onClick={() => talk(question)}>
              {asked.includes(question.id) ? <CheckCircle2 size={16}/> : <span className="dialogue-dot"/>}
              {question.label}
            </button>
          )
        })}
      </div>
      {selected && <div className="dialogue-response" role="status"><strong>{data.name}</strong><p>{selected.response}</p></div>}
    </div>
  )
}
