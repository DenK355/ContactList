import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import { nanoid } from 'nanoid';
import { BeatLoader } from 'react-spinners';
import './App.css';


function App() {
  
  const [contacts, setContacts] = useState([])
  const [contactForEdit, setContactForEdit] = useState(createEmptyContact())

  function createEmptyContact() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    };
  }

  useEffect(getFromStorage, [])

  function getFromStorage() {
    const contacts = JSON.parse(localStorage.getItem('contacts'));
    if (!contacts) {
      setContacts([]);
    } else {
      setContacts(contacts)
    }
  }

  const createContact = (contact) => {
    contact.id = nanoid();
    const arrContacts = [...contacts, contact];
    saveToStorage(arrContacts);
    setContacts(arrContacts)  
    setContactForEdit(createEmptyContact())  
  };

  const updateContact = (contact) => {
      const arrContacts = contacts.map((item) => {
        return item.id === contact.id ? contact : item;
      });
      saveToStorage(arrContacts);
      setContacts(arrContacts)  
      setContactForEdit(createEmptyContact()) 
  };

  const deleteContact = (id) => {
  const arrContacts = contacts.filter(
    (contact) => contact.id !== id
  );
    setContacts(arrContacts) 
    setContactForEdit(
        contactForEdit.id === id
        ? createEmptyContact()
        : contactForEdit
      )
    saveToStorage(arrContacts);
};

  const saveContact = (contact) => {
    if (!contact.id) {
      createContact(contact);
    } else {
      updateContact(contact);
    }
  };

  const addNewContact = () => {
    setContactForEdit(createEmptyContact()) 
  };

  const selectContact = (contact) => {
    setContactForEdit(contact) 
  };

  const saveToStorage = (contacts) => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  };

 
    return (
      <>
        <h1 className='app__title'>Contact List</h1>
        {
          contacts.length > 0 ? 
          <ContactList
          contacts={contacts}
          onAddContact={addNewContact}
          onDelete={deleteContact}
          onEditContact={selectContact}
        />
        : 
        <BeatLoader color='#202b40' />
        }
        
        <ContactForm
          key={contactForEdit.id}
          contactForEdit={contactForEdit}
          onSubmit={saveContact}
          onDelete={deleteContact}
        />
      </>
    );
  }

export default App;
