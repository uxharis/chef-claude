import React from "react";

function FormInputs() {
  function signUp(formData) {
    const email = formData.get("email");
    const pass = formData.get("pass");
    console.log(email, pass);
  }
  return (
    <form action={signUp}>
      <label htmlFor="email"></label>
      <input type="email" name="email" id="email" placeholder="Enter email" />
      <br /> <br />
      <label htmlFor="pass"></label>
      <input type="pass" name="pass" id="pass" placeholder="Enter password" />
      <br /> <br />
      <input type="submit" value="Submit" />
    </form>
  );
}

export default FormInputs;
