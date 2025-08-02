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
      height: 360px; /* Sabit yükseklik */
      transition: transform 0.2s ease-in-out;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      position: relative; /* tooltip için gerekebilir */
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

      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      cursor: pointer;
    }

    .name:hover::after {
      content: attr(title);
      position: absolute;
      bottom: -30px;
      left: 50%;
      transform: translateX(-50%);
      background: #1f2937;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      white-space: normal;
      z-index: 10;
      font-size: 0.75rem;
      max-width: 200px;
    }

    .email {
      font-size: 0.9rem;
      color: #6b7280;
      margin-top: 4px;

      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      cursor: pointer;
    }

    .email:hover::after {
      content: attr(title);
      position: absolute;
      bottom: -30px;
      left: 50%;
      transform: translateX(-50%);
      background: #1f2937;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      white-space: normal;
      z-index: 10;
      font-size: 0.75rem;
      max-width: 200px;
    }

    .slot-container {
      font-style: italic;
      color: #4b5563;
      margin-top: 16px;
      border-top: 1px solid #e5e7eb;
      padding-top: 16px;
      width: 100%;
      position: relative; /* tooltip için */
    }

    ::slotted(p) {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      cursor: pointer;
      margin: 0; /* default p margin'ini sifirla */
    }

    ::slotted(p:hover)::after {
      content: attr(title);
      position: absolute;
      bottom: -30px;
      left: 50%;
      transform: translateX(-50%);
      background: #1f2937;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      white-space: normal;
      z-index: 10;
      font-size: 0.75rem;
      max-width: 200px;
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
        <h3 class="name" title=${this.name}>${this.name}</h3>
        <p class="email" title=${this.email}>${this.email}</p>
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
