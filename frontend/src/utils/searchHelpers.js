export const searchNotes = (notes, query) => {
  if (!query || query.trim() === '') {
    return notes
  }

  const searchTerm = query.toLowerCase().trim()

  return notes.filter(note => {
    const titleMatch = note.title.toLowerCase().includes(searchTerm)
    const contentMatch = note.content.toLowerCase().includes(searchTerm)
    const tagsMatch = note.tags.some(tag => 
      tag.toLowerCase().includes(searchTerm)
    )

    return titleMatch || contentMatch || tagsMatch
  })
}

export const filterByTags = (notes, selectedTags) => {
  if (!selectedTags || selectedTags.length === 0) {
    return notes
  }

  return notes.filter(note => 
    selectedTags.every(tag => note.tags.includes(tag))
  )
}

export const sortNotes = (notes, sortBy = 'updatedAt', order = 'desc') => {
  const sorted = [...notes].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    }
    if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
      return b[sortBy] - a[sortBy]
    }
    return 0
  })

  return order === 'asc' ? sorted.reverse() : sorted
}

export const getAllTags = (notes) => {
  const tagsSet = new Set()
  notes.forEach(note => {
    note.tags.forEach(tag => tagsSet.add(tag))
  })
  return Array.from(tagsSet).sort()
}
