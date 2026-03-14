import { useInput } from "../hooks/useInput";

export const ContactForm = () => {
  const name = useInput("");
  const email = useInput("");
  const message = useInput("")

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`正常に送信されました`)

    name.reset();
    email.reset();
    message.reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>お問い合わせフォーム</h2>

        <div>
          <input
            type="text"
            placeholder="Name"
            value={name.value}
            onChange={name.onChange}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={email.value}
            onChange={email.onChange}
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Message"
            value={message.value}
            onChange={message.onChange}
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};
