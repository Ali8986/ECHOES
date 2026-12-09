export const SAVE_KEY = 'echoes-save-v1'
export const SAVE_VERSION = 2

export const initialState = {
  currentCase: 'the-last-frequency',
  currentLocation: 'title',
  discoveredClues: [],
  inspectedObjects: [],
  solvedPuzzles: [],
  completedObjectives: [],
  currentProgress: 0,
  settings: { reducedMotion: false, textSize: 'default' },
  unlockedLocations: ['wndr-station'],
  inventory: [],
  dialogueProgress: {},
  dialogueChoices: {},
  timeline: [],
  deductions: [],
  ending: null,
  caseCompleted: false,
}

export function deriveProgress(state) {
  const weights = [
    state.solvedPuzzles.includes('auxiliary-frequency'),
    state.solvedPuzzles.includes('apartment-cipher'),
    state.solvedPuzzles.includes('lighthouse-signal'),
    state.deductions.length > 0,
    state.caseCompleted,
  ]
  return Math.min(100, Math.round((weights.filter(Boolean).length / 5) * 100))
}

export function createInitialState() {
  return {
    ...initialState,
    discoveredClues: [],
    inspectedObjects: [],
    solvedPuzzles: [],
    completedObjectives: [],
    settings: { ...initialState.settings },
    unlockedLocations: ['wndr-station'],
    inventory: [],
    dialogueProgress: {},
    dialogueChoices: {},
    timeline: [],
    deductions: [],
  }
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'RESET':
      return createInitialState()
    case 'ENTER_LOCATION':
      return { ...state, currentLocation: action.location }
    case 'INSPECT_OBJECT': {
      let discoveredClues = state.discoveredClues
      let completedObjectives = state.completedObjectives
      if (action.clue && !discoveredClues.includes(action.clue)) {
        discoveredClues = [...discoveredClues, action.clue]
        const objectiveMap = { transmissionLog: 'inspect-log', calibrationChart: 'inspect-chart', recoveredRecording: 'inspect-recording' }
        if (objectiveMap[action.clue]) completedObjectives = [...new Set([...completedObjectives, objectiveMap[action.clue]])]
      }
      const next = { ...state, discoveredClues, inspectedObjects: [...new Set([...state.inspectedObjects, action.object])], completedObjectives }
      return { ...next, currentProgress: deriveProgress(next) }
    }
    case 'SOLVE_PUZZLE': {
      if (state.solvedPuzzles.includes(action.puzzle)) return state
      let discoveredClues = state.discoveredClues
      let completedObjectives = state.completedObjectives
      let unlockedLocations = state.unlockedLocations
      let timeline = state.timeline
      if (action.puzzle === 'auxiliary-frequency') {
        discoveredClues = discoveredClues.includes('recoveredRecording') ? discoveredClues : [...discoveredClues, 'recoveredRecording']
        completedObjectives = [...new Set([...completedObjectives, 'recover-frequency', 'inspect-recording', 'unlock-apartment'])]
        unlockedLocations = [...new Set([...unlockedLocations, 'mara-apartment'])]
        timeline = [...new Set([...timeline, 'wndr-1990'])]
      }
      if (action.puzzle === 'apartment-cipher') {
        completedObjectives = [...new Set([...completedObjectives, 'decode-notebook'])]
        discoveredClues = [...new Set([...discoveredClues, 'northpoint-direction'])]
        unlockedLocations = [...new Set([...unlockedLocations, 'northpoint-lighthouse'])]
        timeline = [...new Set([...timeline, 'apartment-2001'])]
      }
      if (action.puzzle === 'lighthouse-signal') {
        discoveredClues = [...new Set([...discoveredClues, 'backup-transmission', 'lighthouse-record'])]
        completedObjectives = [...new Set([...completedObjectives, 'reconstruct-signal'])]
        timeline = [...new Set([...timeline, 'lighthouse-2001'])]
      }
      const next = { ...state, solvedPuzzles: [...state.solvedPuzzles, action.puzzle], discoveredClues, completedObjectives, unlockedLocations, timeline }
      return { ...next, currentProgress: deriveProgress(next) }
    }
    case 'DISCOVER_CLUE': {
      if (!action.clue) return state
      const discoveredClues = [...new Set([...state.discoveredClues, action.clue])]
      const inventory = action.inventory ? [...new Set([...state.inventory, action.inventory])] : state.inventory
      const timeline = action.timeline ? [...new Set([...state.timeline, action.timeline])] : state.timeline
      const inspectedObjects = [...new Set([...state.inspectedObjects, action.object])]
      const completedObjectives = action.objective ? [...new Set([...state.completedObjectives, action.objective])] : state.completedObjectives
      const next = { ...state, discoveredClues, inventory, timeline, inspectedObjects, completedObjectives }
      return { ...next, currentProgress: deriveProgress(next) }
    }
    case 'TALK':
      return {
        ...state,
        dialogueProgress: { ...state.dialogueProgress, [action.character]: [...new Set([...(state.dialogueProgress[action.character] || []), action.question])] },
        dialogueChoices: action.choice ? { ...state.dialogueChoices, [action.character]: action.choice } : state.dialogueChoices,
      }
    case 'DEDUCT': {
      if (state.deductions.includes(action.deduction)) return state
      const completedObjectives = [...new Set([...state.completedObjectives, action.objective])]
      const timeline = action.timeline ? [...new Set([...state.timeline, action.timeline])] : state.timeline
      const next = { ...state, deductions: [...state.deductions, action.deduction], completedObjectives, timeline }
      return { ...next, currentProgress: deriveProgress(next) }
    }
    case 'CHOOSE_ENDING': {
      const next = { ...state, ending: action.ending, caseCompleted: true, completedObjectives: [...new Set([...state.completedObjectives, 'choose-ending', 'complete-report'])] }
      return { ...next, currentProgress: 100 }
    }
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.settings } }
    default:
      return state
  }
}

export function isValidSave(save) {
  if (!save || !save.state) return false
  if (save.version !== SAVE_VERSION && save.version !== 1) return false
  const s = save.state
  return s.currentCase === 'the-last-frequency'
    && Array.isArray(s.discoveredClues)
    && Array.isArray(s.inspectedObjects)
    && Array.isArray(s.solvedPuzzles)
    && Array.isArray(s.completedObjectives)
}

export function hydrateSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const save = JSON.parse(raw)
    if (!isValidSave(save)) return null
    const migrated = { ...createInitialState(), ...save.state,
      settings: { ...initialState.settings, ...(save.state.settings || {}) },
      discoveredClues: Array.isArray(save.state.discoveredClues) ? save.state.discoveredClues : [],
      inspectedObjects: Array.isArray(save.state.inspectedObjects) ? save.state.inspectedObjects : [],
      solvedPuzzles: Array.isArray(save.state.solvedPuzzles) ? save.state.solvedPuzzles : [],
      completedObjectives: Array.isArray(save.state.completedObjectives) ? save.state.completedObjectives : [],
      unlockedLocations: Array.isArray(save.state.unlockedLocations) ? save.state.unlockedLocations : ['wndr-station'],
      inventory: Array.isArray(save.state.inventory) ? save.state.inventory : [],
      dialogueProgress: save.state.dialogueProgress && typeof save.state.dialogueProgress === 'object' ? save.state.dialogueProgress : {},
      dialogueChoices: save.state.dialogueChoices && typeof save.state.dialogueChoices === 'object' ? save.state.dialogueChoices : {},
      timeline: Array.isArray(save.state.timeline) ? save.state.timeline : [],
      deductions: Array.isArray(save.state.deductions) ? save.state.deductions : [],
      ending: save.state.ending || null,
      caseCompleted: Boolean(save.state.caseCompleted),
    }
    if (migrated.solvedPuzzles.includes('auxiliary-frequency')) {
      migrated.unlockedLocations = [...new Set([...migrated.unlockedLocations, 'mara-apartment'])]
    }
    return migrated
  } catch {
    localStorage.removeItem(SAVE_KEY)
    return null
  }
}

export function persistSave(state) {
  localStorage.setItem(SAVE_KEY, JSON.stringify({ version: SAVE_VERSION, state }))
}

export function clearSave() {
  localStorage.removeItem(SAVE_KEY)
}
