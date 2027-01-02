import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  } , [])

  const handleAddPerson = (event) => {
    event.preventDefault()
    const trimmedName = newName.trim()
    const trimmedNumber = newNumber.trim()
    if (trimmedName === '') {
      alert('name cannot be blank')
      return
    }
    if (persons.some(p => p.name === trimmedName)) {
      alert(`${trimmedName} is already added to phonebook`)
      return
    }
    const nameObject = {
      name: trimmedName,
      number: trimmedNumber,
      id: persons.length + 1
    }
    personService.create(nameObject).then(createdPerson => {
      setPersons(prevPersons => [...prevPersons, createdPerson])
    })
    setNewName('')
    setNewNumber('')
  }

  const normalizedFilter = newFilter.trim().toLowerCase()
  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(normalizedFilter)
  )

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setNewFilter(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter={newFilter} onFilterChange={handleFilterChange} />
      <h3>add a new</h3>
      <PersonForm
        newName={newName}
        newNumber={newNumber}
        onSubmit={handleAddPerson}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} />
    </div>
  )
}

export default App
