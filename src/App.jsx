import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import api from './api/contact-service';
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

  useEffect(() => {
    api.get('/contacts').then((res) => {
      if(!res.data) {
        setContacts([]);
      } else {
        setContacts(res.data);
      }
    })
  }, [])

  // function getFromStorage() {
  //   const contacts = JSON.parse(localStorage.getItem('contacts'));
  //   if (!contacts) {
  //     setContacts([]);
  //   } else {
  //     setContacts(contacts)
  //   }
  // }

  const createContact = (contact) => {
    api.post('/contacts', contact).then((res) => {
      const arrContacts = [...contacts, res.data];
      setContacts(arrContacts)  
      setContactForEdit(createEmptyContact())
    }).catch((error) => {
      console.error('Error creating contact:', error);
    })
  };

  const updateContact = (contact) => {
    api.put(`/contacts/${contact.id}`, contact).then((res) => {
      const arrContacts = contacts.map((item) => {
        return item.id === contact.id ? res.data : item;
      })
      setContacts(arrContacts)
      setContactForEdit(createEmptyContact()) 
    }).catch((error) => {
      console.error('Error updating contact:', error);
    })
    
  };

  const deleteContact = (id) => {

    api.delete(`/contacts/${id}`).then(() => {
      const arrContacts = contacts.filter((contact) => contact.id !== id);
      setContacts(arrContacts);
      setContactForEdit(createEmptyContact());
    }).catch((error) => {
      console.error('Error deleting contact:', error);
    });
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
