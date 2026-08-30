import { Container } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";


export default function HelpPage() {
  return (
    <div className="help-page">
      <Container className="help-container">
        <div className="help-header">
          <span>ZAYN SUPPORT</span>

          <h1>FREQUENTLY ASKED QUESTIONS</h1>

          <p>
            Find answers to common questions about your
            orders, delivery and account.
          </p>
        </div>

        <div className="faq-list">
          <div className="faq-item">
            <div>
              <strong>
                How can I track my order?
              </strong>

              <p>
                You can check your order status from
                the Orders page.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>

          <div className="faq-item">
            <div>
              <strong>
                How long does delivery take?
              </strong>

              <p>
                Standard delivery usually takes
                3–5 business days.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>

          <div className="faq-item">
            <div>
              <strong>
                Can I return my order?
              </strong>

              <p>
                Items can be returned according to
                our return policy.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>

          <div className="faq-item">
            <div>
              <strong>
                What payment methods do you accept?
              </strong>

              <p>
                We accept major debit and credit cards.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>

          <div className="faq-item">
            <div>
              <strong>
                How can I change my account details?
              </strong>

              <p>
                Your personal information can be managed
                from My Account.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>

          <div className="faq-item">
            <div>
              <strong>
                What should I do if my order is late?
              </strong>

              <p>
                Check your order status and contact
                support if the delivery is delayed.
              </p>
            </div>

            <ArrowForwardIcon />
          </div>
        </div>

        <div className="help-contact">
          <div className="help-contact-content">
            <span>NEED MORE HELP?</span>

            <h2>CONTACT ZAYN SUPPORT</h2>

            <p>
              Our support team is here to help with
              your questions.
            </p>
          </div>

          <button
            type="button"
            className="help-contact-button"
          >
            CONTACT US
            <ArrowForwardIcon />
          </button>
        </div>
      </Container>
    </div>
  );
}