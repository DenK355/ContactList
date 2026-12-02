import ContactItem from '../ContactItem/ContactItem';
import './ContactList.css';

export function ContactList(props) {
    return (
      <div className='contact-list'>
        <div className='contact-list__items'>
          {props.contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onDelete={props.onDelete}
              onEdit={props.onEditContact}
            />
          ))}
        </div>
        <button
          id='new-contact-btn'
          className='contact-list__new'
          type='button'
          onClick={props.onAddContact}
        >
          New
        </button>
      </div>
    );
}

export default ContactList;
