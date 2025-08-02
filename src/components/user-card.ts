import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("user-card")
export class UserCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin: 16px;
    }
    .card {
      font-family: inherit;
      background-color: #fff;
      border-radius: 12px;
      box-shadow: 0 4px 12px #0000001a;
      padding: 24px;
      text-align: center;
      width: 250px;
      transition: transform 0.2s ease-in-out;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .card:hover {
      transform: translateY(-5px);
    }
    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      margin-bottom: 16px;
      object-fit: cover;
      border: 4px solid #f0f2f5;
    }
    .name {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 0;
      color: #1f2937;
    }
    .email {
      font-size: 0.9rem;
      color: #6b7280;
      margin-top: 4px;
    }
    .slot-container {
      font-style: italic;
      color: #4b5563;
      margin-top: 16px;
      border-top: 1px solid #e5e7eb;
      padding-top: 16px;
      width: 100%;
    }
    .contact-button {
      margin-top: 16px;
      padding: 8px 16px;
      border: none;
      background-color: #3b82f6;
      color: #fff;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.2s;
    }
    .contact-button:hover {
      background-color: #2563eb;
    }
  `;

  @property({ type: String }) name!: string;
  @property({ type: String }) email!: string;
  @property({ type: String }) avatar!: string;

  private _onContactClick() {
    const event = new CustomEvent("contact-request", {
      detail: { email: this.email, name: this.name },
      bubbles: true, //allows the event to travel up the DOM tree
      composed: true, //allows the event to cross the Shadow DOM boundary
    });
    this.dispatchEvent(event);
  }

  protected render() {
    return html`
      <div class="card">
        <img
          class="avatar"
          src="${this.avatar}"
          alt="Avatar for ${this.name}"
        />
        <h3 class="name">${this.name}</h3>
        <p class="email">${this.email}</p>
        <button class="contact-button" @click=${this._onContactClick}>
          Contact
        </button>
        <div class="slot-container">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "user-card": UserCard;
  }
}
