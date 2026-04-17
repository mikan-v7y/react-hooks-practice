import { useState } from "react";

export const useContactForm = ()=> {
  const initialFormValues = {
    name: "",
    email: "",
    message: ""
  };

  const [formValues, setFormValues] = useState(initialFormValues);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value
    }));
  };

  const reset = () => {
    setFormValues(initialFormValues);
  };

  const validate = () => {
    if (!formValues.name) {
      alert("名前を入力してください");
      return false;
    }

    if (!formValues.email.includes("@")) {
      alert("正しいメールアドレスを入力してください");
      return false;
    }

    if (formValues.message.length < 10) {
      alert("メッセージは10文字以上入力してください");
      return false;
    }

    return true;
  };

  return {
    formValues,
    onChange,
    reset,
    validate
  };
};
