import { useState } from "react";
import { useInput } from "../hooks/useInput";

export const ContactForm = () => {
  const name = useInput("");
  const email = useInput("");
  const message = useInput("")

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.value) {
      alert("名前を入力してください");
      return;
    }

    if (!email.value.includes("@")) {
      alert("正しいメールアドレスを入力してください");
      return;
    }

    if (message.value.length < 10) {
      alert("メッセージは10文字以上入力してください");
      return;
    }

    alert(`正常に送信されました`)

    setSubmittedData({ name: name.value, email: email.value, message: message.value });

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
          <textarea
            placeholder="Message"
            value={message.value}
            onChange={message.onChange}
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
