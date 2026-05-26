import { useRef, type FormEvent, useEffect, useState } from "react";

interface input {
  name: string;
  placeholder: string;
  type: string;
  value?: string;
}

interface formProps {
  title: string;
  inputs: Array<input>;
  submit: string;
  setData: (data: any) => void;
}

const Form = ({ title, inputs, submit, setData }: formProps) => {
  const data = useRef<Record<string, any>>({});
  const [previews, setPreviews] = useState<Record<string, string>>({});

  const sendData = (event: FormEvent) => {
    event.preventDefault();
    setData(data.current);
  };

  const textInputs = inputs.filter(i => i.type !== "file");
  const fileInputs = inputs.filter(i => i.type === "file");

  return (
    <form onSubmit={sendData} className="edit-form-component">
      <h2 className="edit-form-title">{title}</h2>
      
      <div className="edit-form-layout">
        {/* القسم الأيسر: حقول النصوص */}
        <div className="edit-left-column">
          {textInputs.map((input, index) => {
            const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
              data.current[input.name] = event.target.value;
            };

            return (
              <div key={index} className="edit-input-group">
                <label className="edit-input-label">
                  {input.name.charAt(0).toUpperCase() + input.name.slice(1)}
                </label>
                <input
                  type={input.type}
                  name={input.name}
                  placeholder={input.placeholder}
                  onChange={handleChange}
                  defaultValue={input.value || ""}
                  required
                  className="edit-form-input"
                />
              </div>
            );
          })}
        </div>


        <div className="edit-right-column">
          {fileInputs.map((input, index) => {
            const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
              const file = event.target.files?.[0];
              if (file) {
                data.current[input.name] = file;
                setPreviews(prev => ({ ...prev, [input.name]: URL.createObjectURL(file) }));
              }
            };

            const currentPreview = previews[input.name] || input.value;

            return (
              <div key={index} className="edit-input-group file-group-layout">
                <label className="edit-input-label">
                  {input.name.charAt(0).toUpperCase() + input.name.slice(1)}
                </label>
                <div className="edit-image-preview-box">
                  <input
                    type="file"
                    name={input.name}
                    id={`file-${input.name}`}
                    onChange={handleChange}
                    className="edit-hidden-file"
                    accept="image/*"
                  />
                  <label htmlFor={`file-${input.name}`} className="edit-preview-label-zone">
                    {currentPreview ? (
                      <img src={currentPreview} alt="Preview" className="edit-image-img" />
                    ) : (
                      <span className="edit-upload-placeholder">📸</span>
                    )}
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      <div className="edit-submit-container">
        <input type="submit" value={submit} className="edit-submit-btn" />
      </div>
    </form>
  );
};

export default Form;