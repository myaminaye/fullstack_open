import { useState } from 'react'
import { Filter } from './components/Filter';
import { NewForm } from './components/NewForm';
import { Persons } from './components/Persons';
import personService from "./services/persons";
import { useEffect } from 'react';
import './index.css'
import Notification from './components/Notification';

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newContact, setNewContact] = useState(
    {
      name: '',
      number: '',
      id: '',
    }
  );

  const [searchValue, setSearchValue] = useState('');
  const [notification, setNotification] = useState({
    message: "",
    type: "",
  });

  const showNotification = (message, type) => {
    setNotification({
      message,
      type,
    });

    setTimeout(() => {
      setNotification({
        message: "",
        type: "",
      });
    }, 3000);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const existingPerson = persons.find((person) => person.name === newContact.name);

    if (existingPerson) {
      if (window.confirm(`${existingPerson.name} is already added to the phonebook, replace the old number with new one?`)) {
        const updatedPerson = { ...existingPerson, number: newContact.number };

        personService.update(existingPerson.id, updatedPerson)
          .then((returnedPerson) => {
            setPersons(persons.map((person) =>
              person.id !== existingPerson.id ? person : returnedPerson
            ));
            setNewContact({ name: '', number: '' });
            showNotification(`Updated phone number for ${existingPerson.name}`, 'success');
          })
          .catch(() => {
            showNotification(
              `Information of ${existingPerson.name} has already been removed from server.`,
              "error"
            );

            setPersons(
              persons.filter((p) => p.id !== existingPerson.id)
            );
          });
      }
      return;
    }

    const newPersonObject = {
      name: newContact.name,
      number: newContact.number,
    };

    personService.create(newPersonObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson));
        setNewContact({ name: '', number: '' });
        showNotification(`Added ${newPersonObject.name}`, 'success')
      })
      .catch(error => {
        console.log("error",error)
        showNotification(error.response.data.error, 'error')
      })
  };

  const handleChangeName = (event) => {
    event.preventDefault();
    setNewContact({ ...newContact, name: event.target.value });
  }

  const handleChangePhone = (event) => {
    event.preventDefault();
    setNewContact({ ...newContact, number: event.target.value });
  }

  const filteredPersons = !searchValue ? persons : persons.filter((person) =>
    person.name.toLowerCase().includes(searchValue.toLowerCase()));

  useEffect(() => {
    personService.getAll()
      .then(response => {
        setPersons(response)
      })
  }, [])

  const deletePerson = (id) => {
    const aboutToDelete = persons.find(person => person.id === id)

    if (window.confirm(`Do you want to delete ${aboutToDelete.name}?`)) {
      personService.deletePerson(id)
        .then(() => {
          setPersons((prevPersons) =>
            prevPersons.filter((person) => person.id !== id)
          );
          showNotification(`Deleted ${aboutToDelete.name}`, 'success')
        })
        .catch(() => {
          showNotification(
            `Information of ${aboutToDelete.name} has already been removed from server.`,
            "error"
          );

          setPersons((prevPersons) =>
            prevPersons.filter((person) => person.id !== id)
          );
        });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification} />
      <Filter searchValue={searchValue} setSearchValue={setSearchValue} />

      <h3>Add a new contact to phonebook</h3>
      <NewForm
        newContact={newContact}
        handleSubmit={handleSubmit}
        handleChangeName={handleChangeName}
        handleChangePhone={handleChangePhone} />

      <h3>Numbers</h3>
      <Persons filteredPersons={filteredPersons} onDelete={deletePerson} />
    </div>
  )
}

export default App