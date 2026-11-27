import { Component } from "react";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import { nanoid } from "nanoid";
import "./App.css";

class App extends Component {
  state = {
    contacts: [],
    contactForEdit: this.createEmptyContact(),
  };

  createEmptyContact() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    };
  }

  componentDidMount() {
    const contacts = JSON.parse(localStorage.getItem("contacts"));
    if (!contacts) {
      this.setState({
        contacts: [],
      });
    } else {
      this.setState({
        contacts: [...contacts],
      });
    }
  }

  createContact = (contact) => {
    contact.id = nanoid();
    const contacts = [...this.state.contacts, contact];
    this.saveToStorage(contacts);
    this.setState({
      contacts: contacts,
      contactForEdit: this.createEmptyContact(),
    });
  };

  updateContact = (contact) => {
    this.setState((state) => {
      const contacts = state.contacts.map((item) => {
        return item.id === contact.id ? contact : item;
      });
      this.saveToStorage(contacts);
      return {
        contacts: contacts,
        contactForEdit: this.createEmptyContact(),
      };
    });
  };

  deleteContact = (id) => {
  const contacts = this.state.contacts.filter(
    (contact) => contact.id !== id
  );

  this.setState((state) => ({
    contacts,
    contactForEdit:
      state.contactForEdit.id === id
        ? this.createEmptyContact()
        : state.contactForEdit,
  }));

  this.saveToStorage(contacts);
};

  saveContact = (contact) => {
    if (!contact.id) {
      this.createContact(contact);
    } else {
      this.updateContact(contact);
    }
  };

  addNewContact = () => {
    this.setState({
      contactForEdit: this.createEmptyContact(),
    });
  };

  selectContact = (contact) => {
    this.setState({
      contactForEdit: contact,
    });
  };

  saveToStorage = (contacts) => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  };

  render() {
    return (
      <>
        <h1 className="app__title">Contact List</h1>
        <ContactList
          contacts={this.state.contacts}
          onAddContact={this.addNewContact}
          onDelete={this.deleteContact}
          onEditContact={this.selectContact}
        />
        <ContactForm
          key={this.state.contactForEdit.id}
          contactForEdit={this.state.contactForEdit}
          onSubmit={this.saveContact}
          onDelete={this.deleteContact}
        />
      </>
    );
  }
}
export default App;
