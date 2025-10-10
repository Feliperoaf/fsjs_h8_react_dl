import { createContext, useState } from "react"

const FormContext = createContext()

export default  function FormDataprovider({children}) {
      const [formData, setFormData] = useState({
      email:"",
      password:"",
    });

    const formDataSet = {formData, setFormData}

  return (
    <FormContext.Provider value={formDataSet}>
      {children}
    </FormContext.Provider>
  )
}

export {FormContext}
