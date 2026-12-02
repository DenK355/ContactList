import {useEffect, useState} from 'react';
import './ContactForm.css';

export function ContactForm(props){
  const [myState, setMyState] = useState({
    ...props.contactForEdit,
  });

  useEffect(() => {
    //eslint-disable-next-line
    setMyState({
      ...props.contactForEdit,
    });
  }, [props.contactForEdit]);

  function createEmptyContact() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    };
  }

  const onClearField = (event) => {
  const { name } = event.target;

  setMyState((prev) => ({
    ...prev,
    [name]: '',
  }));
};

const handleInputChange = (event) => {
  setMyState((prev) => ({
    ...prev,
    [event.target.name]: event.target.value,
  }));
};

  

  const onFormSubmit = (e) => {
    e.preventDefault();
    props.onSubmit({
      ...myState,
    });
    if (!myState.id) {
      setMyState({
        ...createEmptyContact(),
      });
    }
  };

  const onContactDelete = () => {
    props.onDelete(myState.id);
    setMyState({
      ...createEmptyContact(),
    });
  };

    return (
      <form className='contact-form' onSubmit={onFormSubmit}>
        <input
          className='contact-form__input'
          type='text'
          placeholder='First Name'
          value={myState.firstName}
          name='firstName'
          onChange={handleInputChange}
        />
        <button
          className='contact-form__clear'
          type='button'
          name='firstName'
          onClick={onClearField}
        >
          X
        </button>
        <input
          className='contact-form__input'
          type='text'
          placeholder='Last Name'
          value={myState.lastName}
          name='lastName'
          onChange={handleInputChange}
        />
        <button
          className='contact-form__clear'
          type='button'
          name='lastName'
          onClick={onClearField}
        >
          X
        </button>
        <input
          className='contact-form__input'
          type='email'
          placeholder='Email'
          value={myState.email}
          name='email'
          onChange={handleInputChange}
        />
        <button
          className='contact-form__clear'
          type='button'
          name='email'
          onClick={onClearField}
        >
          X
        </button>
        <input
          className='contact-form__input'
          type='text'
          placeholder='Phone'
          value={myState.phone}
          name='phone'
          onChange={handleInputChange}
        />
        <button
          className='contact-form__clear'
          type='button'
          name='phone'
          onClick={onClearField}
        >
          X
        </button>
        <div className='contact-form__actions'>
          <button className='contact-form__save' type='submit'>
            Save
          </button>
          {myState.id ? (
            <button
              className='contact-form__delete'
              type='button'
              onClick={onContactDelete}
            >
              Delete
            </button>
          ) : (
            ''
          )}
        </div>
      </form>
    );
  }

export default ContactForm;
