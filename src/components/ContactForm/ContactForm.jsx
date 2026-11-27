import { Component } from "react";
import "./ContactForm.css";

export class ContactForm extends Component {
  state = {
    ...this.props.contactForEdit,
  };

  createEmptyContact() {
    return {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    };
  }

  onClearField = (event) => {
    const { name } = event.target;

    this.setState({
      [name]: "",
    });
  };

  handleInputChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  static getDerivedStateFromProps(props, state) {
    if (state.id === props.contactForEdit.id) {
      return {};
    }
    return {
      ...props.contactForEdit,
    };
  }

  onFormSubmit = (e) => {
    e.preventDefault();
    this.props.onSubmit({
      ...this.state,
    });
    if (!this.state.id) {
      this.setState({
        ...this.createEmptyContact(),
      });
    }
  };

  onContactDelete = () => {
    this.props.onDelete(this.state.id);
    this.setState({
      ...this.createEmptyContact(),
    });
  };

  render() {
    return (
      <form className="contact-form" onSubmit={this.onFormSubmit}>
        <input
          className="contact-form__input"
          type="text"
          placeholder="First Name"
          value={this.state.firstName}
          name="firstName"
          onChange={this.handleInputChange}
        />
        <button
          className="contact-form__clear"
          type="button"
          name="firstName"
          onClick={this.onClearField}
        >
          X
        </button>
        <input
          className="contact-form__input"
          type="text"
          placeholder="Last Name"
          value={this.state.lastName}
          name="lastName"
          onChange={this.handleInputChange}
        />
        <button
          className="contact-form__clear"
          type="button"
          name="lastName"
          onClick={this.onClearField}
        >
          X
        </button>
        <input
          className="contact-form__input"
          type="email"
          placeholder="Email"
          value={this.state.email}
          name="email"
          onChange={this.handleInputChange}
        />
        <button
          className="contact-form__clear"
          type="button"
          name="email"
          onClick={this.onClearField}
        >
          X
        </button>
        <input
          className="contact-form__input"
          type="text"
          placeholder="Phone"
          value={this.state.phone}
          name="phone"
          onChange={this.handleInputChange}
        />
        <button
          className="contact-form__clear"
          type="button"
          name="phone"
          onClick={this.onClearField}
        >
          X
        </button>
        <button className="contact-form__save" type="submit">
          Save
        </button>
        {this.state.id ? (
          <button
            className="contact-form__delete"
            type="button"
            onClick={this.onContactDelete}
          >
            Delete
          </button>
        ) : (
          ""
        )}
      </form>
    );
  }
}

export default ContactForm;
