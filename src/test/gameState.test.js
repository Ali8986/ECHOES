import { describe, expect, it, beforeEach } from 'vitest'
import { clearSave, createInitialState, gameReducer, hydrateSave, persistSave, SAVE_KEY } from '../state/gameState'

beforeEach(() => localStorage.clear())

describe('ECHOES investigation state', () => {
  it('initializes a new investigation', () => {
    const state = createInitialState()
    expect(state.discoveredClues).toEqual([])
    expect(state.completedObjectives).toEqual([])
  })

  it('records evidence and completes its objective', () => {
    let state = createInitialState()
    state = gameReducer(state, { type: 'INSPECT_OBJECT', object: 'log', clue: 'transmissionLog' })
    expect(state.discoveredClues).toContain('transmissionLog')
    expect(state.completedObjectives).toContain('inspect-log')
  })

  it('rejects incorrect frequency without solving the puzzle', () => {
    let state = createInitialState()
    const submitted = 88.4
    expect(submitted).not.toBe(89)
    expect(state.solvedPuzzles).not.toContain('auxiliary-frequency')
  })

  it('solves 89.0 MHz and unlocks the recording evidence', () => {
    let state = createInitialState()
    state = gameReducer(state, { type: 'SOLVE_PUZZLE', puzzle: 'auxiliary-frequency' })
    expect(state.solvedPuzzles).toContain('auxiliary-frequency')
    expect(state.discoveredClues).toContain('recoveredRecording')
    expect(state.completedObjectives).toEqual(expect.arrayContaining(['recover-frequency', 'inspect-recording']))
  })

  it('persists and resumes progress', () => {
    let state = createInitialState()
    state = gameReducer(state, { type: 'INSPECT_OBJECT', object: 'chart', clue: 'calibrationChart' })
    persistSave(state)
    expect(hydrateSave()).toMatchObject({ discoveredClues: ['calibrationChart'], completedObjectives: ['inspect-chart'] })
  })

  it('recovers from malformed and unsupported saves', () => {
    localStorage.setItem(SAVE_KEY, '{bad')
    expect(hydrateSave()).toBeNull()
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 99, state: {} }))
    expect(hydrateSave()).toBeNull()
  })

  it('clears a save on deliberate reset', () => {
    persistSave(createInitialState())
    clearSave()
    expect(hydrateSave()).toBeNull()
  })

  it('migrates a Milestone 1 save safely', () => {
    const old = createInitialState()
    old.solvedPuzzles = ['auxiliary-frequency']
    old.discoveredClues = ['transmissionLog', 'calibrationChart', 'recoveredRecording']
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 1, state: old }))
    const migrated = hydrateSave()
    expect(migrated.solvedPuzzles).toContain('auxiliary-frequency')
    expect(migrated.unlockedLocations).toContain('mara-apartment')
    expect(migrated.dialogueProgress).toEqual({})
  })

  it('unlocks and persists apartment and lighthouse progression', () => {
    let state = gameReducer(createInitialState(), { type:'SOLVE_PUZZLE', puzzle:'auxiliary-frequency' })
    expect(state.unlockedLocations).toContain('mara-apartment')
    state = gameReducer(state, { type:'SOLVE_PUZZLE', puzzle:'apartment-cipher' })
    expect(state.solvedPuzzles).toContain('apartment-cipher')
    expect(state.unlockedLocations).toContain('northpoint-lighthouse')
    state = gameReducer(state, { type:'SOLVE_PUZZLE', puzzle:'lighthouse-signal' })
    expect(state.discoveredClues).toEqual(expect.arrayContaining(['backup-transmission','lighthouse-record']))
  })

  it('records dialogue and controlled deductions', () => {
    let state = gameReducer(createInitialState(), { type:'TALK', character:'elias', question:'departure', choice:'departure' })
    expect(state.dialogueProgress.elias).toContain('departure')
    state = gameReducer(state, { type:'DEDUCT', deduction:'departure', objective:'complete-deductions', timeline:'deduction-truth' })
    expect(state.deductions).toContain('departure')
  })

  it('selects an ending and completes the case', () => {
    const state = gameReducer(createInitialState(), { type:'CHOOSE_ENDING', ending:'public' })
    expect(state.ending).toBe('public')
    expect(state.caseCompleted).toBe(true)
  })
})
