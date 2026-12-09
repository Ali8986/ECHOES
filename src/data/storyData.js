export const DIALOGUE = {
  elias: {
    name: 'Elias Vale',
    role: 'Retired radio engineer',
    questions: [
      { id:'equipment', label:'What did the 89.0 MHz relay prove?', response:'It proves the final carrier came from equipment outside WNDR. Mara knew the station layout better than anyone, and she asked me to keep the timing private.', requires:[] },
      { id:'departure', label:'Did Mara plan to disappear?', response:'She planned to leave Greyhaven, not vanish. She wanted the broadcast to explain nothing and be left alone afterward. I helped preserve that choice.', requires:['recoveredRecording'] },
      { id:'privacy', label:'Why conceal her departure?', response:'Mara feared the town would make her grief public. Elias: “I promised not to turn a private decision into a spectacle.”', requires:['maraLetter'] },
    ],
  },
  ruth: {
    name: 'Ruth Calder',
    role: 'Former Northpoint lighthouse keeper',
    questions: [
      { id:'relay', label:'How did the lighthouse relay work?', response:'Northpoint could carry 89.0 MHz through the backup transmitter when the coast station was down. It required a deliberate three-tone sequence.', requires:['northpointDirection'] },
      { id:'night', label:'What happened on November 18?', response:'At 23:19, the relay carried Mara’s tones. Elias arrived with Mara’s instruction sheet. Nothing about that night was a storm accident.', requires:['backupTransmission'] },
    ],
  },
}

export const TIMELINE = {
  'wndr-1990': { year:'2001', time:'23:17', title:'Auxiliary relay begins', detail:'WNDR log records the auxiliary signal while the normal broadcast log goes silent.' },
  'apartment-2001': { year:'2001', time:'Before 23:19', title:'Mara prepares her departure', detail:'The notebook and letter establish that Mara arranged a private leaving and deliberately encoded Northpoint.' },
  'lighthouse-2001': { year:'2001', time:'23:19', title:'Northpoint carries the eleven-second signal', detail:'Three ascending tones reconstruct Mara’s intentional backup transmission.' },
  'deduction-truth': { year:'2001', time:'Final reconstruction', title:'Private departure confirmed', detail:'The evidence connects Mara’s intentional relay signal to Elias’s decision to protect the timing of her departure.' },
}

export const DEDUCTIONS = {
  departure: {
    id:'departure',
    title:'Mara arranged her own departure',
    evidence:['maraLetter','lighthouseRecord','recoveredRecording'],
    objective:'complete-deductions',
    timeline:'deduction-truth',
    conclusion:'Mara deliberately left Greyhaven and used Northpoint to preserve a private, intentional final transmission.',
  },
  eliassupport: {
    id:'eliassupport',
    title:'Elias protected Mara’s wish for privacy',
    evidence:['maraLetter','lighthouseRecord','lighthouseMaintenance'],
    objective:'complete-deductions',
    timeline:'deduction-truth',
    conclusion:'Elias concealed the timing rather than the facts: Mara requested privacy and he respected it.',
  },
}

export const ENDINGS = {
  quiet: {
    title:'The Quiet Truth',
    detail:'Return Mara’s private letter and protect her privacy.',
    conclusion:'You return Mara’s letter to Elias and seal the private correspondence. The recovered evidence establishes that Mara left by choice, but her letters and personal details remain hers. Greyhaven receives only the truth it needs.',
  },
  public: {
    title:'The Public Record',
    detail:'Release the evidence while protecting personal details.',
    conclusion:'You publish a verified public account of the intentional transmission and lighthouse relay. Mara’s private letter remains withheld, preserving dignity while correcting the official explanation.',
  },
  archive: {
    title:'The Preserved Echo',
    detail:'Archive the complete evidence for future investigators.',
    conclusion:'You place every recording, document and deduction into a sealed investigator archive. Mara’s privacy is preserved through restricted access, while the complete truth survives for whoever Greyhaven trusts next.',
  },
}
