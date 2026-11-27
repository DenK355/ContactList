import { Component } from "react";
import ContactItem from "../ContactItem/ContactItem";
import "./ContactList.css";

export class ContactList extends Component {
  render() {
    return (
      <div className="contact-list">
        <div className="contact-list__items">
          {this.props.contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onDelete={this.props.onDelete}
              onEdit={this.props.onEditContact}
            />
          ))}
        </div>
        <button
          id="new-contact-btn"
          className="contact-list__new"
          type="button"
          onClick={this.props.onAddContact}
        >
          New
        </button>
      </div>
    );
  }
}

export default ContactList;
