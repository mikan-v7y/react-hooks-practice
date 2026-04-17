import { useState } from "react";
import { useContactForm } from "../hooks/useContactForm";

export const ContactForm = () => {
  const { formValues, onChange, reset, validate } = useContactForm();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedData(formValues);
      alert("正常に送信されました");
      reset();
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>お問い合わせフォーム</h2>

        <div>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formValues.name}
            onChange={onChange}
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formValues.email}
            onChange={onChange}
          />
        </div>

        <div>
          <textarea
            name="message"
            placeholder="Message"
            value={formValues.message}
            onChange={onChange}
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div>
          <h3>前回の送信内容:</h3>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Message: {submittedData.message}</p>
        </div>
      )}
    </>
  );
};
