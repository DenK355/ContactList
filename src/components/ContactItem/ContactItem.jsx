import './ContactItem.css';

export function ContactItem(props) {

  const onItemDelete = (e) => {
    e.stopPropagation();
    props.onDelete(props.contact.id);
  }

  const onContactEdit = (e) => {
    e.stopPropagation();
    props.onEdit(props.contact);
  }

    return (
      <>
        {<div className='contact-item'>
          <p className='contact-name' onDoubleClick={onContactEdit}>{props.contact.firstName} {props.contact.lastName}</p>
          <span className='delete-btn' onClick={onItemDelete}>X</span>
        </div>}
      </>
    )
}

export default ContactItem;
