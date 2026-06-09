import React, { useState } from "react";

const InputField = ({
  name,
  id,
  type,
  placeholder,
  required,
  onChange,
  value,
}) => {
  return (
    <input
      value={value}
      onChange={onChange}
      required={required}
      type={type}
      id={id}
      name={name}
      className="border-b p-3 border-gray-400 focus:outline-none"
      placeholder={placeholder}
    />
  );
};

const LabelField = ({ htmlFor, label }) => {
  return (
    <label className="text-md font-semibold" htmlFor={htmlFor}>
      {label}
    </label>
  );
};

const SelectField = ({
  name,
  id,
  options,
  required,
  value,
  onChange,
  defaultOption = "Select Service",
}) => {
  return (
    <select
      name={name}
      onChange={onChange}
      value={value}
      id={id}
      required={required}
      className="border-b cursor-pointer border-gray-400 p-3 text-gray-500 focus:outline-none bg-transparent"
    >
      <option value="">{defaultOption}</option>

      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
const Form = () => {
  const [FormData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    EmailId: "",
    PhoneNumber: "",
    Service: "",
    Message: "",
    Image: null,
  });

  const HandleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted !");
  };

  const ValueChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    console.log("data: ", FormData);
  };

  const ImageChange = (e) => {
    const file = e.target.files?.[0];

    setFormData((prev) => ({
      ...prev,
      Image: file,
    }));
  };
  return (
    <div className="min-h-screen bg-black flex justify-center items-center ">
      <div className="bg-white w-full max-w-2xl rounded-xl p-5 md:p-10 flex flex-col justify-center items-center gap-10">
        <h1 className="text-xl font-semibold">Send Us Message</h1>
        <form
          className="flex flex-col gap-5 max-w-7xl w-full"
          onSubmit={HandleSubmit}
        >
          <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
            <div className="flex flex-col gap-3">
              <LabelField htmlFor={"FirstName"} label={"First Name"} />
              <InputField
                onChange={ValueChange}
                type={"text"}
                value={FormData.FirstName}
                name={"FirstName"}
                id={"FirstName"}
                placeholder={"Enter First Name"}
              />
            </div>
            <div className="flex flex-col gap-3">
              <LabelField htmlFor={"LastName"} label={"Last Name"} />
              <InputField
                onChange={ValueChange}
                value={FormData.LastName}
                type={"text"}
                name={"LastName"}
                id={"LastName"}
                placeholder={"Enter Last Name"}
              />
            </div>
            <div className="flex flex-col gap-3">
              <LabelField htmlFor={"EmailId"} label={"Email Address"} />
              <InputField
                required
                onChange={ValueChange}
                value={FormData.EmailId}
                type={"email"}
                name={"EmailId"}
                id={"EmailId"}
                placeholder={"Your Email Address"}
              />
            </div>

            <div className="flex flex-col gap-3">
              <LabelField htmlFor={"PhoneNumber"} label={"Phone Number"} />
              <InputField
                onChange={ValueChange}
                required
                value={FormData.PhoneNumber}
                type={"tel"}
                name={"PhoneNumber"}
                id={"PhoneNumber"}
                placeholder={"Your Phone Number"}
              />
            </div>

            <div className="flex flex-col gap-3">
              <LabelField htmlFor="Service" label="Service" />

              <SelectField
                id="Service"
                name="Service"
                onChange={ValueChange}
                required
                value={FormData.Service}
                options={[
                  {
                    value: "web-development",
                    label: "Web Development",
                  },
                  {
                    value: "ui-ux-design",
                    label: "UI/UX Design",
                  },
                  {
                    value: "seo",
                    label: "SEO",
                  },
                ]}
              />
            </div>

            <div className="flex flex-col gap-3">
              <LabelField htmlFor={"Message"} label={"Message"} />
              <InputField
                onChange={ValueChange}
                value={FormData.Message}
                required
                type={"text"}
                name={"Message"}
                id={"Message"}
                placeholder={"Your Message For Us !"}
              />
            </div>

            <div className="flex flex-col gap-3 md:col-span-2">
              <LabelField htmlFor="Image" label="Upload Image" />

              <label
                htmlFor="Image"
                className="border-2 border-dashed border-gray-400 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 transition-colors"
              >
                <span className="text-lg font-medium">Upload Image</span>
                <span className="text-sm text-gray-500">
                  Click to browse or drag and drop
                </span>

                <input
                  onChange={ImageChange}
                  required
                  type="file"
                  id="Image"
                  name="Image"
                  accept="image/*"
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="p-2 cursor-pointer text-lg bg-blue-700 hover:bg-blue-500 text-white"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;