export const presetClassNames = (preset, styles) => {
    if (!preset) return ''
    
    if (typeof preset === 'string') {
      return styles[preset] || ''
    } 
    
    return preset.reduce((classNames, el) => `${classNames} ${styles[el] || ''}`, '')
  }