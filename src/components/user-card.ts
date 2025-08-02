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
      background-color: #ffffff;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      padding: 24px;
      text-align: center;
      width: 250px;
      transition: transform 0.2s ease-in-out;
    }
    .card:hover {
      transform: translateY(-5px);
    }
    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      margin: 0 auto 16px;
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
  `;

  @property({ type: String }) name!: string;
  @property({ type: String }) email!: string;
  @property({ type: String }) avatar!: string;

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
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "user-card": UserCard;
  }
}
